#!/bin/bash

SCREENS_DIR="src/screens"
IMPORTS_SET_FILE=$(mktemp)

echo "🔍 Collecting unique component imports from $SCREENS_DIR ..."
echo ""

find "$SCREENS_DIR" -type f -name "*.tsx" | while read screen_file; do
  grep -oE 'from\s+["'"'"']([^"'"'"']*components[^"'"'"']+)["'"'"']' "$screen_file" | while read -r line; do
    # Extract the path after 'from'
    import_path=$(echo "$line" | sed -E 's/from\s+["'"'"']([^"'"'"']+)["'"'"']/\1/')

    # Normalize to /components/... regardless of ../../ or @
    normalized_path=$(echo "$import_path" | sed -E 's|.*components|/components|')

    # Add to set (file-based for deduplication)
    echo "$normalized_path" >> "$IMPORTS_SET_FILE"
  done
done

echo "✅ Unique component paths imported by screens:"
sort "$IMPORTS_SET_FILE" | uniq

rm "$IMPORTS_SET_FILE"
