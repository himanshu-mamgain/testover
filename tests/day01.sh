TITLE="Filesystem navigation"

setup() {
  local code=$((RANDOM % 9000 + 1000))
  mkdir -p maze/{north,south,east}/{a,b,c}
  local rooms=(maze/{north,south,east}/{a,b,c})
  touch "${rooms[RANDOM % ${#rooms[@]}]}/.key-$code"
}

show_tasks() {
  cat <<'T'
1. Create a directory named project
2. Create project/src/utils with a single command
3. Create an empty file project/src/index.js
4. Create a hidden file named .env inside project
5. Create the directories logs and archive with a single command
6. A hidden file .key-NNNN is somewhere inside maze/. Find it, then create
   an empty file named found-NNNN (same number) in the day01 folder
T
}

found_key() {
  local key
  key=$(find maze -name '.key-*' | head -n 1)
  [[ -n "$key" && -f "found-${key##*.key-}" ]]
}

check() {
  task "project directory"        test -d project
  task "project/src/utils"        test -d project/src/utils
  task "project/src/index.js"     test -f project/src/index.js
  task "hidden .env file"         test -f project/.env
  task "logs and archive"         test -d logs -a -d archive
  task "found the hidden key"     found_key
}

QUIZ=(
  "What does pwd print?|The previous directory|The current working directory|Your password|The parent directory|b"
  "Which command shows hidden files in long format?|ls -h|ls -r|ls -la|ls -d|c"
  "What does 'cd -' do?|Goes to the home directory|Goes up one level|Goes to the root directory|Goes to the previous directory|d"
  "Which of these is an absolute path?|/var/log|../log|./log|log/app|a"
  "What does touch do to a file that already exists?|Empties it|Deletes it|Updates its timestamps|Renames it|c"
)
