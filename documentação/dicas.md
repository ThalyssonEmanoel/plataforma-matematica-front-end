# Dicas

## Geral 

- `alt+shift+f` -> Formatação do código no windows;
- `ctrl+shift+i` -> Formatação do código no Linux;
- `COMMAND + SHIFT + P` -> Formatação do código no MAC;
-  "cy": "npx cypress open", -> Abre a tela interativa do cypress
-  "cypress:ci": "cypress run" -> Roda o cypress no terminal

## Comandos do Git

- `git add . && git commit -m "Insira uma mensagem" && git push origin 0-insira-sua-branch` Adiciona, comita e envia alterações para a branch especificada;
- `git pull --no-commit --no-ff origin branch` Faz pull sem criar um commit automático ou fast-forward;
- `git config -e --config` Configurar o email e o usuário no vscode;
- `git rm --cached FILENAME` Caso o arquivo que esteja presente no .gitignore não esteja sendo ignorado.. 
- `git stash`; Salva temporariamente as mudanças não comitadas da branch atual;
- `git stash pop`; Aplica as mudanças salvas no stash e remove-as do stash;
- `git reset --hard HEAD`; Desfaz todas as mudanças não comitadas;
- `git reflog`; Mostra um histórico de todos os comandos git executados;
- `git rm --cached cypress/screenshots -r para apagar o cache do cypress`

## Docker

- `docker build -t plataforma-matematica-img .`;
- `docker build -t plataforma-matematica-img .`;
- `docker images`;
- `docker run -d -p 8080:8080 --name plantaforma-matematica-cont plataforma-matematica-img`

## Comandos Diversos

- `sudo kill -9 $(sudo lsof -t -i:3051)` &rarr; Derruba uma porta
- `du -sh *`; Mostra o tamanho de cada diretório e arquivo no diretório atual;
- `df -h`; Mostra o uso do disco em um formato legível;
- `ps aux | grep process_name`; Lista todos os processos que correspondem ao nome fornecido;
- `history | grep command`; Busca por um comando específico no histórico de comandos;

## Para atualizar ou mudar de versão do node siga os seguintes passos:

### Instalação do NVM
```bash
`curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash`;
```

```bash
export NVM_DIR="$([ -z "${XDG_CONFIG_HOME-}" ] && printf %s "${HOME}/.nvm" || printf %s "${XDG_CONFIG_HOME}/nvm")"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh" # This loads nvm
```

### Instalação de uma versão específica do Node.js

```bash
nvm install 21.7.3
```