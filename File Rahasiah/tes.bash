zip2john File_Rahasiah.zip > zip.hash
john --wordlist=wordlist.txt zip.hash
john --show zip.hash