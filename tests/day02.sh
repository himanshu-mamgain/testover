TITLE="File operations"

setup() {
  echo "linux notes" > notes.txt
  echo "first draft" > draft.txt
  echo "weekly report" > report.txt
  echo "temporary" > junk.tmp
  mkdir olddir trash config
  touch trash/a.log trash/b.log
  echo "port=3000" > config/app.conf
}

show_tasks() {
  cat <<'T'
1. Copy notes.txt to backup/notes.txt (create backup first)
2. Rename draft.txt to final.txt
3. Move report.txt into backup
4. Delete junk.tmp
5. Delete the empty directory olddir
6. Delete the trash directory and everything in it
7. Copy the config directory to config-copy
8. Create a hard link to notes.txt named notes-hard
9. Create a soft link to notes.txt named notes-soft
T
}

copied()    { [[ -f notes.txt ]] && cmp -s notes.txt backup/notes.txt && ! [[ notes.txt -ef backup/notes.txt ]]; }
renamed()   { [[ ! -e draft.txt ]] && grep -qx "first draft" final.txt; }
moved()     { [[ ! -e report.txt ]] && grep -qx "weekly report" backup/report.txt; }
hard_link() { [[ -f notes-hard && ! -L notes-hard && notes-hard -ef notes.txt ]]; }
soft_link() { [[ -L notes-soft && notes-soft -ef notes.txt ]]; }

check() {
  task "copied notes.txt"          copied
  task "renamed draft.txt"         renamed
  task "moved report.txt"          moved
  task "deleted junk.tmp"          test ! -e junk.tmp
  task "removed olddir"            test ! -e olddir
  task "removed trash"             test ! -e trash
  task "copied config directory"   test -f config/app.conf -a -f config-copy/app.conf
  task "hard link"                 hard_link
  task "soft link"                 soft_link
}

QUIZ=(
  "Which option lets cp copy a directory?|-f|-r|-d|-a only works on files|b"
  "When does rmdir succeed?|Only on an empty directory|On any directory|Only with sudo|Only on hidden directories|a"
  "A file has one hard link. You delete the original name. The data is|Lost|Moved to trash|Still reachable through the link|Corrupted|c"
  "You delete the target of a soft link. The link is now|A copy of the file|Broken|Deleted too|A hard link|b"
  "What does ls -i show?|File sizes|Ignored files|Image files|Inode numbers|d"
)
