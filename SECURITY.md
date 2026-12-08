# Segurança

Revisão completa pendente; este documento não certifica segurança.

- Verificar autorização administrativa no servidor, nunca apenas no HTML.
- Auditar RLS, grants, RPCs SECURITY DEFINER, search_path e auth.uid().
- Validar economia, recompensas e resultados no servidor, protegendo contra duplicidade e concorrência.
- Testar permissões como visitante, usuário comum e administrador.
- Nunca versionar chaves service_role, senhas SMTP, tokens privados ou dados pessoais.
- Manter backups privados e testar restauração; revisar Storage e autenticação.
- Reportar falhas em privado ao responsável pelo projeto.
