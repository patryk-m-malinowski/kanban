pomidor-build() {
  meteor build ./release/ --architecture os.linux.x86_64
}

pomidor-copy() {
  rsync -a --progress release/pomidor.tar.gz pomidor@patrykmalinowski.com:/home/pomidor
}