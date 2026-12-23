# Sourced by each fixture. Eval runs start with an empty home, so uv downloads about 1 GB
# before the first CAD tool call can finish: that measures a first-time user. To measure a returning
# user, write the absolute path of a filled uv cache to evals/.uv-cache-path.
_cache_file="$(dirname "${BASH_SOURCE[0]}")/.uv-cache-path"
if [ -f "$_cache_file" ]; then
  for _dir in "$HOME/AppData/Roaming/uv" "$HOME/.config/uv"; do
    mkdir -p "$_dir"
    printf "cache-dir = '%s'\n" "$(tr -d '\r\n' < "$_cache_file")" > "$_dir/uv.toml"
  done
fi
