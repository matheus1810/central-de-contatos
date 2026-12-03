# Central de Contatos

Plugin para WordPress que centraliza o cadastro de contatos no painel administrativo e permite exibir a lista no site com o bloco **Lista de Contatos** ou o shortcode `[cc_contatos]`.

Ideal para criar uma página com contatos de uma equipe, empresas parceiras ou prestadores de serviço, mantendo os dados organizados em um único lugar.

## Funcionalidades

- Cadastro, edição e exclusão de contatos pelo menu **Contatos**.
- Campos para nome, telefone, e-mail, WhatsApp e empresa.
- Exibição dos contatos publicados em ordem alfabética pelo nome ou do mais recente ao mais antigo.
- Bloco **Lista de Contatos** e shortcode para inserir e configurar a listagem em páginas e posts.
- Página **Central de Contatos** para salvar um número geral de WhatsApp.
- Verificação de permissões, proteção por nonce, sanitização dos dados salvos e escape dos dados exibidos.

## Requisitos

- WordPress 6.8 ou superior. O registro do bloco usa `wp_register_block_types_from_metadata_collection()`, disponível a partir dessa versão.
- PHP 8.0 ou superior.

A versão atual do plugin é **1.1.0**.

## Instalação

### Pela pasta de plugins

1. Baixe ou clone este repositório.
2. Coloque a pasta `central-de-contatos` dentro de `wp-content/plugins/` da sua instalação WordPress.
3. No painel do WordPress, acesse **Plugins → Plugins instalados**.
4. Localize **Central de Contatos** e clique em **Ativar**.

A estrutura deve ficar assim:

```text
wp-content/
└── plugins/
    └── central-de-contatos/
        ├── central-de-contatos.php
        ├── admin/
        ├── build/
        └── includes/
```

### Pelo painel do WordPress

1. Prepare um arquivo ZIP contendo a pasta `central-de-contatos` com os arquivos do plugin.
2. Acesse **Plugins → Adicionar novo → Enviar plugin**.
3. Selecione o arquivo ZIP e clique em **Instalar agora**.
4. Após a instalação, clique em **Ativar plugin**.

## Como usar

### 1. Cadastre seus contatos

1. No painel do WordPress, abra o menu **Contatos**.
2. Clique em **Adicionar contato**.
3. Informe o nome do contato no título.
4. Na caixa **Dados do contato**, preencha os campos desejados:

| Campo | Exemplo |
| --- | --- |
| Telefone | (11) 3333-4444 |
| E-mail | contato@example.com |
| WhatsApp | 5511999999999 |
| Empresa | Empresa Exemplo |

5. Clique em **Publicar**. Para alterar um cadastro existente, edite o contato e clique em **Atualizar**.

### 2. Exiba os contatos com o bloco

1. Abra uma página ou um post no editor de blocos.
2. Clique em **+**, pesquise por **Lista de Contatos** e insira o bloco.
3. Selecione o bloco e, na barra lateral, abra **Configurações** para ajustar a lista.

| Controle | O que faz |
| --- | --- |
| **Quantidade** | Define o limite de contatos entre 1 e 50. O padrão é 5. |
| **Ordenação** | **Título** (padrão) ordena pelo nome de A a Z. **Mais recentes** ordena pela data de publicação, do mais novo ao mais antigo. |
| **Mostrar e-mail** | Exibe ou oculta os endereços de e-mail. Vem ativado por padrão. |

Na aba **Estilos**, o bloco oferece controles de cor do texto e do fundo, margem e preenchimento para seu contêiner, conforme o suporte do tema. Publique ou atualize a página para salvar os ajustes.

### 3. Exiba os contatos com o shortcode

No editor de blocos, insira o shortcode a seguir em um bloco **Shortcode**. No editor clássico, insira-o diretamente no conteúdo da página ou do post.

```text
[cc_contatos]
```

Sem atributos, o shortcode exibe todos os contatos publicados em ordem alfabética pelo nome, com os e-mails preenchidos. Use os atributos opcionais para ajustar a lista.

| Atributo | Valores | Padrão |
| --- | --- | --- |
| `quantidade` | Um inteiro positivo limita o número de contatos. Use `-1` para exibir todos. | `-1` |
| `ordenacao` | `title` ordena pelo nome de A a Z. `date` ordena pela data de publicação, do mais novo ao mais antigo. | `title` |
| `mostrar_email` | `0` oculta os e-mails. `1` exibe os e-mails preenchidos. | `1` |

O exemplo abaixo lista até 10 contatos, começando pelos mais recentes, com os e-mails ocultos.

```text
[cc_contatos quantidade="10" ordenacao="date" mostrar_email="0"]
```

No bloco e no shortcode, o telefone aparece como link para ligação (`tel:`) e o e-mail, quando exibido, como link para envio (`mailto:`). Quando não há contatos publicados, a lista exibe “Nenhum contato cadastrado.”

### 4. Estilize a lista

O bloco e o shortcode usam as mesmas classes. Use-as no CSS do tema para personalizar a lista. Para ajustar a cor de texto que o plugin aplica à lista, use `.cc-contatos`.

| Classe | Elemento |
| --- | --- |
| `.cc-contatos` | Contêiner da lista de contatos. |
| `.cc-contato` | Contêiner de um contato. |
| `.cc-contato__nome` | Título com o nome do contato. |
| `.cc-contato__dados` | Lista de dados do contato, como empresa, telefone, e-mail e WhatsApp. |

Este exemplo adiciona um preenchimento interno de 20 pixels à lista.

```css
.cc-contatos {
  padding: 20px;
}
```

### 5. Configure o número geral de WhatsApp

1. Acesse o menu **Central de Contatos** no painel.
2. Preencha o campo **Número do WhatsApp**.
3. Clique em **Salvar Opções**.

Essa configuração armazena um número geral separado dos números de cada contato. Na versão atual, esse número não é exibido pelo shortcode nem gera um botão de WhatsApp.

## Tecnologias e organização

O plugin utiliza PHP e APIs nativas do WordPress:

- **Custom Post Type** `cc_contato` para os cadastros.
- **Post Meta** para os dados de cada contato.
- **Settings API** para a configuração geral de WhatsApp.
- **Shortcode API** e **API de blocos** para exibir a listagem no site.

Os arquivos principais ficam organizados em:

| Caminho | Responsabilidade |
| --- | --- |
| `central-de-contatos.php` | Inicialização e informações do plugin. |
| `includes/class-cc-plugin.php` | Carregamento das classes, menu e ciclo de vida do plugin. |
| `includes/class-cc-cpt.php` | Registro do tipo de conteúdo e salvamento dos contatos. |
| `includes/class-cc-settings.php` | Configuração do número geral de WhatsApp. |
| `includes/class-cc-blocks.php` | Registro do bloco Lista de Contatos. |
| `includes/class-cc-lista.php` | Consulta dos contatos, validação dos parâmetros e geração do HTML da lista. |
| `includes/class-cc-shortcode.php` | Exibição dos contatos pelo shortcode. |
| `admin/views/` | Formulários do painel administrativo. |
| `src/lista-contatos/` | Código-fonte e estilos do bloco. |
| `build/` | Manifesto e arquivos do bloco carregados pelo WordPress. |

## Decisões técnicas

- **CPT em vez de tabela própria:** os contatos têm uma estrutura simples, então o CPT permite aproveitar o cadastro no painel, as permissões e as APIs do WordPress sem criar e manter uma tabela adicional.
- **`public => false`:** os contatos são gerenciados no painel e exibidos pelo bloco ou pelo shortcode, sem precisar de páginas individuais públicas ou aparecer na busca padrão do site; `show_ui => true` mantém a interface administrativa.
- **`save_post_cc_contato` em vez de `save_post`:** o hook específico executa a rotina de salvamento apenas para contatos, evitando chamadas ao salvar páginas, posts e outros tipos de conteúdo.
- **Exclusão de dados apenas no uninstall:** desativar pode ser uma pausa temporária, por isso preserva os cadastros para uma futura reativação; a desinstalação remove os posts, seus metadados e a configuração para não deixar dados do plugin no banco.
- **Bloco dinâmico** com HTML gerado em `render.php` a cada visita. A consulta usa os dados atuais do banco, então novos cadastros e edições aparecem nas páginas que usam o bloco sem precisar salvá-las de novo. Um bloco estático usaria `save.js` para gravar o HTML da lista em `post_content` ao salvar a página.
- **`CC_Lista` compartilhada** para centralizar a consulta, a validação dos parâmetros e a geração do HTML da lista usados pelo bloco e pelo shortcode.
- **`build/` no Git** para que o bloco funcione ao clonar o repositório ou instalar o ZIP sem instalar o Node.js nem executar `npm run build`. O custo são diffs maiores nos commits que atualizam os arquivos compilados.
- **Estilização do shortcode pelo CSS do tema** para manter os atributos voltados à listagem e evitar um parâmetro para cada propriedade CSS. Os controles visuais ficam no editor do bloco.

## Desativação e exclusão

Desativar o plugin mantém os contatos e as configurações no banco de dados.

**Atenção:** excluir o plugin pelo painel do WordPress remove permanentemente os contatos cadastrados pelo plugin, seus metadados e a configuração geral de WhatsApp. Faça um backup antes de excluir se precisar preservar essas informações.

## Contribuições

Sugestões, relatos de problemas e pull requests são bem-vindos. Para relatar um problema, descreva os passos para reproduzi-lo e informe as versões do WordPress, do PHP e do plugin.

## Autor

Desenvolvido por [Matheus de Souza dos Santos](https://github.com/matheus1810).

## Licença

GPLv2 ou posterior, conforme declarado no `readme.txt` do plugin.
