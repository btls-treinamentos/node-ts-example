# api-backend

Backend em Node.js com TypeScript para exemplo de projeto.

Este projeto de exemplo configura um app modelo utilizando node com typescript, sequelize rodando em um container docker. 

Este projeto possui as seguintes rotas:

**Autenticação** (`/auth`) — sem autenticação:
- `POST /auth` — autentica o usuário e retorna access token e refresh token
- `POST /auth/refresh` — renova o access token a partir de um refresh token válido

**Usuários** (`/user`) — requer autenticação via JWT:
- `GET /user` — lista todos os usuários
- `GET /user/:id` — retorna um usuário pelo ID
- `POST /user` — cria um novo usuário
- `POST /user/search` — busca usuários com filtros
- `PUT /user/:id` — atualiza os dados de um usuário

Utilize estas rotas como exemplo para criar novas models, services, controllers e routes.

## Requisitos
- Node.js >= 16
- npm ou yarn
- Docker (opcional)

## Instalação
1. Clone o repositório
2. Instale dependências:
```bash
npm install
```

## Variáveis de ambiente

Crie um arquivo `.env` baseado em `.env.example`:

```env
# Banco de dados (MySQL)
DB_USER=root              # Usuário do banco de dados
DB_PASSWORD=example       # Senha do banco de dados
DB_NAME=mydb              # Nome do banco de dados
DB_HOST=db                # Host do banco (use 'db' para Docker, 'localhost' para local)

# Autenticação JWT
JWT_SECRET=               # Chave secreta para assinar os access tokens
JWT_REFRESH_SECRET=       # Chave secreta para assinar os refresh tokens
JWT_EXPIRES_IN=2h         # Tempo de expiração do access token (ex: 2h, 1d)
```

> **Atenção:** Nunca commite o arquivo `.env` com valores reais. Utilize senhas e segredos fortes em produção.

## Criptografia de senhas (Argon2)

Este projeto utiliza [Argon2](https://github.com/ranisalt/node-argon2) — vencedor da Password Hashing Competition — para armazenar senhas com segurança. Senhas nunca são salvas em texto puro no banco de dados.

### Fluxo de cadastro / atualização

1. O cliente envia a senha em texto puro via HTTPS.
2. O `user.service.ts` chama `argon2.hash(password)` antes de persistir o registro.
3. O hash gerado (formato `$argon2id$...`) é armazenado na coluna `password_hash` da tabela `users`.

### Fluxo de autenticação (login)

1. O cliente envia e-mail e senha.
2. O `auth.service.ts` busca o usuário pelo e-mail e chama `argon2.verify(user.passwordHash, password)`.
3. O Argon2 extrai os parâmetros de custo do próprio hash e recalcula internamente — **não é necessário armazenar salt separadamente**.
4. Se a verificação passar, são gerados um *access token* (JWT de curta duração, controlado por `JWT_EXPIRES_IN`) e um *refresh token* (assinado com `JWT_REFRESH_SECRET`).

### Por que Argon2?

| Característica | Argon2 |
|---|---|
| Resistente a GPU/ASIC | Sim (uso intensivo de memória) |
| Salt automático | Sim (embutido no hash) |
| Variante padrão | `argon2id` (combina resistência a side-channel e GPU) |
| Algoritmo recomendado por | OWASP, NIST |

## Scripts úteis
```bash
# Desenvolvimento com reload
npm run dev

# Compilar TypeScript
npm run build

# Executar build
npm start

# Testes
npm test

# Lint
npm run lint

# Formatar
npm run format
```

(Altere os scripts no package.json conforme necessário.)

## Docker (opcional)
Build e run:
```bash
docker build -t api-backend .
docker run -p 3000:3000 --env-file .env api-backend
```



## Execução Local
Para execução local utilize o arquivo docker-compose.yml, para isso na raiz do projeto digite:

```bash
docker compose up
```

## Banco de dados
O projeto utiliza um banco de dados mysql com sequelize, para execução local utilize o container com o banco de dados incluso. Para uso produtivo, ajuste as variaveis de ambiente para apontar para o banco de dados de PRD.

O banco de dados local utiliza a porta padrão 3306, caso ja esteja em uso vc pode alterar a porta nas variáveis de ambiente ou paralizar os processos utilizando esta porta.

Este projeto possui uma única tabela chamada users que pode ser utilizada como referência, caso não necessite dela basta remover e criar novas migrations e models utilizando ela de exemplo


O script entripoint.sh configura o banco de dados e executa as migrations diretamente no docker, não sendo necessário criar o banco de dados local, comando abaixo.

Para criar o banco de dados local utilize o comando abaixo dentro do container. Executar apenas na primeira vez que for utilizar. Utilize o plugin do docker no vscode para acessar o contaiener pelo terminal

```bash
npx sequelize db:create
```

## Sequelize 

Para atualizações no modelo de dados é necessário o uso das migrations. Veja pasta migrations na raiz do projeto

1. Gerar Migration
```bash
npx sequelize-cli migration:generate --name create-users;  
```

2. Executar as Migrations
```bash
npx sequelize-cli db:migrate
```

3. Desfazer  ultima migration
```bash
npx sequelize-cli db:migrate:undo
```

4. Desfazer todas as migrations
```bash
npx sequelize-cli db:migrate:undo:all
```

## Contribuição
Abra issues e PRs. Siga as regras de estilo e testes.

## Licença

Copyright 2026 <BTLS Consultoria e Serviços Especializados LTDA>

Licensed under the Apache License, Version 2.0 (the "License"); you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the License for the specific language governing permissions and
limitations under the License.

TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

1. Definitions.

   "License" shall mean the terms and conditions for use, reproduction,
   and distribution as defined by Sections 1 through 9 of this document.

   "Licensor" shall mean the copyright owner or entity authorized by
   the copyright owner that is granting the License.

   "Legal Entity" shall mean the union of the acting entity and all
   other entities that control, are controlled by, or are under common
   control with that entity. For the purposes of this definition,
   "control" means (i) the power, direct or indirect, to cause the
   direction or management of such entity, whether by contract or
   otherwise, or (ii) ownership of fifty percent (50%) or more of the
   outstanding shares, or (iii) beneficial ownership of such entity.

   "You" (or "Your") shall mean an individual or Legal Entity
   exercising permissions granted by this License.

   "Source" form shall mean the preferred form for making modifications,
   including but not limited to software source code, documentation
   source, and configuration files.

   "Object" form shall mean any form resulting from mechanical
   transformation or translation of a Source form, including but not
   limited to compiled object code, generated documentation, and
   conversions to other media types.

   "Work" shall mean the work of authorship, whether in Source or
   Object form, made available under the License, as indicated by a
   copyright notice that is included in or attached to the work
   (an example is provided in the Appendix below).

   "Derivative Works" shall mean any work, whether in Source or Object
   form, that is based on (or derived from) the Work and for which the
   editorial revisions, annotations, elaborations, or other modifications
   represent, as a whole, an original work of authorship. For the purposes
   of this License, Derivative Works shall not include works that remain
   separable from, or merely link (or bind by name) to the interfaces of,
   the Work and Derivative Works thereof.

   "Contribution" shall mean any work of authorship, including the
   original version of the Work and any modifications or additions
   to that Work or Derivative Works thereof, that is intentionally
   submitted to Licensor for inclusion in the Work by the copyright owner
   or by an individual or Legal Entity authorized to submit on behalf of
   the copyright owner. For the purposes of this definition, "submitted"
   means any form of electronic, verbal, or written communication sent
   to the Licensor or its representatives, including but not limited to
   communication on electronic mailing lists, source code control systems,
   and issue tracking systems that are managed by, or on behalf of, the
   Licensor for the purpose of discussing and improving the Work, but
   excluding communication that is conspicuously marked or otherwise
   designated in writing by the copyright owner as "Not a Contribution."

   "Contributor" shall mean Licensor and any individual or Legal Entity
   on behalf of whom a Contribution has been received by Licensor and
   subsequently incorporated within the Work.

2. Grant of Copyright License. Subject to the terms and conditions of
   this License, each Contributor hereby grants to You a perpetual,
   worldwide, non-exclusive, no-charge, royalty-free, irrevocable
   copyright license to reproduce, prepare Derivative Works of,
   publicly display, publicly perform, sublicense, and distribute the
   Work and such Derivative Works in Source or Object form.

3. Grant of Patent License. Subject to the terms and conditions of
   this License, each Contributor hereby grants to You a perpetual,
   worldwide, non-exclusive, no-charge, royalty-free, irrevocable
   (except as stated in this section) patent license to make, have made,
   use, offer to sell, sell, import, and otherwise transfer the Work,
   where such license applies only to those patent claims licensable
   by such Contributor that are necessarily infringed by their
   Contribution(s) alone or by combination of their Contribution(s)
   with the Work to which such Contribution(s) was submitted. If You
   institute patent litigation against any entity (including a
   cross-claim or counterclaim in a lawsuit) alleging that the Work
   or a Contribution incorporated within the Work constitutes direct
   or contributory patent infringement, then any patent licenses
   granted to You under this License for that Work shall terminate
   as of the date such litigation is filed.

4. Redistribution. You may reproduce and distribute copies of the
   Work or Derivative Works thereof in any medium, with or without
   modifications, and in Source or Object form, provided that You
   meet the following conditions:

   (a) You must give any other recipients of the Work or
       Derivative Works a copy of this License; and

   (b) You must cause any modified files to carry prominent notices
       stating that You changed the files; and

   (c) You must retain, in the Source form of any Derivative Works
       that You distribute, all copyright, patent, trademark, and
       attribution notices from the Source form of the Work,
       excluding those notices that do not pertain to any part of
       the Derivative Works; and

   (d) If the Work includes a "NOTICE" text file as part of its
       distribution, then any Derivative Works that You distribute must
       include a readable copy of the attribution notices contained
       within such NOTICE file, excluding those notices that do not
       pertain to any part of the Derivative Works, in at least one
       of the following places: within a NOTICE text file distributed
       as part of the Derivative Works; within the Source form or
       documentation, if provided along with the Derivative Works; or,
       within a display generated by the Derivative Works, if and
       wherever such third-party notices normally appear. The contents
       of the NOTICE file are for informational purposes only and
       do not modify the License. You may add Your own attribution
       notices within Derivative Works that You distribute, alongside
       or as an addendum to the NOTICE text from the Work, provided
       that such additional attribution notices cannot be construed
       as modifying the License.

   You may add Your own copyright statement to Your modifications and
   may provide additional or different license terms and conditions
   for use, reproduction, or distribution of Your modifications, or
   for any such Derivative Works as a whole, provided Your use,
   reproduction, and distribution of the Work otherwise complies with
   the conditions stated in this License.

5. Submission of Contributions. Unless You explicitly state otherwise,
   any Contribution intentionally submitted for inclusion in the Work
   by You to the Licensor shall be under the terms and conditions of
   this License, without any additional terms or conditions.
   Notwithstanding the above, nothing herein shall supersede or modify
   the terms of any separate license agreement you may have executed
   with Licensor regarding such Contributions.

6. Trademarks. This License does not grant permission to use the trade
   names, trademarks, service marks, or product names of the Licensor,
   except as required for reasonable and customary use in describing the
   origin of the Work and reproducing the content of the NOTICE file.

7. Disclaimer of Warranty. Unless required by applicable law or
   agreed to in writing, Licensor provides the Work (and each
   Contributor provides its Contributions) on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
   implied, including, without limitation, any warranties or conditions
   of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
   PARTICULAR PURPOSE. You are solely responsible for determining the
   appropriateness of using or redistributing the Work and assume any
   risks associated with Your exercise of permissions under this License.

8. Limitation of Liability. In no event and under no legal theory,
   whether in tort (including negligence), contract, or otherwise,
   unless required by applicable law (such as deliberate and grossly
   negligent acts) or agreed to in writing, shall any Contributor be
   liable to You for damages, including any direct, indirect, special,
   incidental, or consequential damages of any character arising as a
   result of this License or out of the use or inability to use the
   Work (including but not limited to damages for loss of goodwill,
   work stoppage, computer failure or malfunction, or any and all
   other commercial damages or losses), even if such Contributor
   has been advised of the possibility of such damages.

9. Accepting Warranty or Additional Liability. While redistributing
   the Work or Derivative Works thereof, You may choose to offer,
   and charge a fee for, acceptance of support, warranty, indemnity,
   or other liability obligations and/or rights consistent with this
   License. However, in accepting such obligations, You may act only
   on Your own behalf and on Your sole responsibility, not on behalf
   of any other Contributor, and only if You agree to indemnify,
   defend, and hold each Contributor harmless for any liability
   incurred by, or claims asserted against, such Contributor by reason
   of your accepting any such warranty or additional liability.

END OF TERMS AND CONDITIONS

APPENDIX: How to apply the Apache License to your work.

   To apply the Apache License to your work, attach the following
   boilerplate notice, with the fields enclosed by brackets "[]"
   replaced with your own identifying information. (Don't include
   the brackets!) The text should be placed in a file named
   "LICENSE" in the project's root, and a short notice can be added
   to source files.

   Copyright [yyyy] [name of copyright owner]

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.