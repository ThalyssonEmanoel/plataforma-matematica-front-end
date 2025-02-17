const VerificarPermissao = ({ rota, verbo, children }) => {
    const permissoes = JSON.parse(process.env.NEXT_PUBLIC_PROFESSOR_PERMISSOES);
    //NEXT_PUBLIC_ALUNO_PERMISSOES=

    //console.log(permissoes)

    const permissao = permissoes.find((permissao) => permissao.rota === rota);

    console.log(permissao)

    if (permissao && permissao[verbo]) {
        return <>{children}</>
    }

    return null;
}

export default VerificarPermissao;