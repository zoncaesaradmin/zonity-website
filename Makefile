.PHONY: help serve clean stage-app-kit

# Static site root. Future build output can land in DIST.
DIST ?= dist
PORT ?= 8000
BIND ?= 0.0.0.0
export KIT_VERSION

help:
	@echo "Targets:"
	@echo "  serve  - preview on all interfaces (localhost + LAN) port $(PORT)"
	@echo "  clean  - remove build output and local junk"
	@echo "  stage-app-kit KIT_VERSION=1.0.1 - build and stage a versioned Zonapp kit (requires ZON_WS)"

serve:
	@echo "Serving on http://localhost:$(PORT)/ (and LAN)"
	@ipconfig getifaddr en0 2>/dev/null | sed 's|^|  phone/LAN: http://|;s|$$|:$(PORT)/|' || true
	@ipconfig getifaddr en1 2>/dev/null | sed 's|^|  phone/LAN: http://|;s|$$|:$(PORT)/|' || true
	python3 -m http.server $(PORT) --bind $(BIND)

clean:
	rm -rf $(DIST)
	find . -name .DS_Store -type f -delete

stage-app-kit:
	@set -eu; \
	case "$${ZON_WS:-}" in \
		/*) ;; \
		*) echo 'Set ZON_WS to an absolute workspace directory, such as export ZON_WS="$$HOME/ws"' >&2; exit 2 ;; \
	esac; \
	code_dir="$$ZON_WS/appliance-code"; \
	if [ ! -d "$$code_dir" ]; then \
		echo "Missing appliance-code checkout under ZON_WS: $$code_dir" >&2; exit 2; \
	fi; \
	version=$$(printf '%s\n' "$$KIT_VERSION" | grep -m 1 -Ex '(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)' || true); \
	if [ -z "$$version" ] || [ "$$version" != "$$KIT_VERSION" ]; then \
		echo 'Set KIT_VERSION to a release version such as 1.0.1' >&2; exit 2; \
	fi; \
	downloads=downloads/zonapp-kit; \
	if [ -e "$$downloads/$$version" ]; then \
		echo "Kit version already exists at $$downloads/$$version" >&2; exit 2; \
	fi; \
	stage=$$(mktemp -d); \
	trap 'rm -rf "$$stage"' EXIT; \
	$(MAKE) -C "$$code_dir" mini-app-kit OUT_DIR="$$stage/$$version" KIT_VERSION="$$version" KIT_SOURCE_COMMIT="$(KIT_SOURCE_COMMIT)"; \
	archive=zonapp-kit-v1.tar.gz; \
	(cd "$$stage/$$version" && shasum -a 256 "$$archive" > "$$archive.sha256"); \
	mkdir -p "$$downloads"; \
	mv "$$stage/$$version" "$$downloads/"; \
	printf 'Staged %s and checksum in %s/%s/\n' "$$archive" "$$downloads" "$$version"
