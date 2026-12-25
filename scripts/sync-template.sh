#!/usr/bin/env bash
# Rebuild create-agent-rules/template from the sources.
set -euo pipefail
cd "$(dirname "$0")/.."
TEMPLATE=create-agent-rules/template
ASSETS="$TEMPLATE/skills/lgm-init/assets"

rm -rf "$TEMPLATE"
mkdir -p "$ASSETS/.agent_rules"
cp -R skills/. "$TEMPLATE/skills/"
cp .agent_rules/*.md "$ASSETS/.agent_rules/"
# The first line of AGENTS.md is a rule for this repo only.
tail -n +3 AGENTS.md > "$ASSETS/AGENTS.md"
