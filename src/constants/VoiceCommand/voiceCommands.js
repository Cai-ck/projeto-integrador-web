export const PERFIL_VOICE_COMMANDS = [
  
  // Comandos de alterar dados
  {
    id: "dictate-nome",
    prefixes: ["alterar nome para", "alterar nome", "mudar nome", "mudar o nome para", "nome para", "escrever nome", "trocar nome para", 
              "modificar nome para", "modificar nome"],
    action: "SET_NOME",
  },
  {
    id: "dictate-email",
    prefixes: ["alterar e-mail para", "alterar e-mail", "mudar e-mail para", "mudar e-mail", "e-mail para", "escrever e-mail", 
               "modificar e-mail para", "modificar e-mail"],
    action: "SET_EMAIL",
  },
  {
    id: "dictate-telefone",
    prefixes: ["alterar telefone para", "mudar telefone para", "telefone para", "escrever telefone", "escreva o telefone",
              "modificar telefone para", "alterar telefone para", "modifique o telefone para", "coloque o telefone"],
    action: "SET_TELEFONE",
  },
  {
    id: "dictate-nascimento",
    prefixes: ["alterar nascimento para", "alterar data de nascimento para", "data de nascimento para", 
              "nascimento para", "escrever o nascimento", "escrever data de nascimento", "modificar data de nascimento para", 
              "modificar nascimento para", "trocar data de nascimento para", "mude data de nascimento para", 
              "mude nascimento para", "modifique a data de nascimente para", "modifique nascimento para",
              "coloque a data de nascimento de", "coleque o nascimento de", "coloque a data de nascimento para",
              "coloque o nascimento para"],
    action: "SET_NASCIMENTO",
  },

  // Navegação entre campos de textos 
  {
    id: "next-field",
    phrases: ["proximo campo", "avancar campo", "proximo", "avancar para o proximo", "vai pro proximo", 
              "ir para proximo", "avancar", "va para o proximo campo"],
    action: "NEXT_FIELD",
  },
  {
    id: "prev-field",
    phrases: ["campo anterior", "voltar campo", "anterior", "retorna campo", "antes", "volta",],
    action: "PREV_FIELD",
  },
  {
    id: "focus-nome",
    phrases: ["ir para nome", "ir para o campo nome", "campo nome", "focar nome", "vai para nome", "focar no nome", "vai no nome"],
    action: "FOCUS_NOME",
  },
  {
    id: "focus-email",
    phrases: ["ir para e-mail", "campo e-mail", "focar e-mail", "vai para e-mail"],
    action: "FOCUS_EMAIL",
  },
  {
    id: "focus-telefone",
    phrases: ["ir para telefone", "campo telefone", "focar telefone", "vai para telefone"],
    action: "FOCUS_TELEFONE",
  },
  {
    id: "focus-nascimento",
    phrases: ["ir para nascimento", "ir para data de nascimento", "campo nascimento", "data de nascimento",
              "focar nascimento", "focar data de nascimento", "vai para o nascimento", "vai para data de nascimento"],
    action: "FOCUS_NASCIMENTO",
  },

  // Ações gerais
  {
    id: "toggle-edit",
    phrases: ["editar", "editar perfil", "cancelar", "cancelar edicao", "sair da edicao", "saia da edicao",
             "cancele"],
    action: "TOGGLE_EDIT",
  },
  {
    id: "save-profile",
    phrases: ["salvar", "save", "salvar perfil", "salvar o perfil", "salve"],
    action: "SAVE_PROFILE",
  },
  {
    id: "toggle-password",
    phrases: ["trocar senha", "alterar senha", "senha", "modificar senha"],
    action: "TOGGLE_PASSWORD",
  },
  {
    id: "update-password",
    phrases: ["atualizar senha", "atualizar", "atualize",],
    action: "UPDATE_PASSWORD",
  },
  {
    id: "toggle-theme",
    phrases: ["mudar tema", "trocar tema"],
    action: "TOGGLE_THEME",
  },
  {
    id: "scroll-down",
    phrases: ["rolar para baixo", "descer", "ir para baixo", "desça", ],
    action: "SCROLL_DOWN",
  },
  {
    id: "scroll-up",
    phrases: ["rolar para cima", "subir", "topo", "ir para cima", "suba"],
    action: "SCROLL_UP",
  },
];