# Configuração de referência · Avaliação de Frameworks Modernos

Os exemplos documentam as configurações do exercício acadêmico. Os campos são fictícios ou estão vazios.

- **Frontend.** O [exemplo web](novo-frontend/vite-project/firebase-web.example.json) mostra os campos de configuração do Firebase usados pelo cliente Vue. Em uma demonstração em projeto próprio, obtenha a configuração em **Configurações do projeto → Geral → Seus aplicativos**. [Configuração do cliente Firebase](https://firebase.google.com/docs/web/setup)
- **Backend.** O [exemplo do Firebase Admin](backend/firebase-admin.example.json) mostra o formato do arquivo que o código atual espera em `backend/firebase-admin.json`. O exemplo serve para consulta. Uma execução real depende de credenciais autorizadas e protegidas. Se a disciplina ainda exigir uma demonstração, avalie em separado a leitura de credenciais fora do checkout, com Application Default Credentials. [Configuração do Firebase Admin SDK](https://firebase.google.com/docs/admin/setup)

## Verificação de recursos no Firebase

1. No **Firebase Console**, selecione o projeto pelo identificador mostrado em **Configurações do projeto** e confira quais aplicativos acadêmicos ainda estão associados.
2. Em **Authentication**, confira se há provedores habilitados e sinais de uso. Se houver Firestore, Realtime Database ou Storage provisionados, confira também a finalidade e as permissões de acesso. Registre somente o estado dos recursos.
3. Na página **Contas de serviço** do Google Cloud Console, confira as chaves gerenciadas pelo usuário e a finalidade de cada uma. O campo malformado identificado no GitHub não determina o estado das chaves no IAM. Registre somente quais dependências precisariam de revisão. [Inventário de chaves no IAM](https://docs.cloud.google.com/iam/docs/keys-list-get)
4. Se algum recurso tiver de continuar ativo, confirme as restrições da chave de API web para a aplicação e as APIs em uso. A chave de configuração web e as credenciais de conta de serviço exercem papéis distintos. [Chaves de API do Firebase](https://firebase.google.com/docs/projects/api-keys)
