export const PERFIL_VOICE_COMMANDS = [
  
  // Comandos de alterar dados
  {
    id: "dictate-nome",
    prefixes: ["alterar nome para", "alterar nome", "mudar nome", "mudar o nome para", "nome para", "escrever nome", "trocar nome para", 
              "modificar nome para", "modificar nome"],
    action: "Alterar nome",
  },
  {
    id: "dictate-email",
    prefixes: ["alterar email para", "alterar email", "mudar email para", "mudar email", "email para", "escrever email", 
               "modificar email para", "modificar email"],
    action: "Alterar email",
  },
  {
    id: "dictate-telefone",
    prefixes: ["alterar telefone para", "mudar telefone para", "telefone para", "escrever telefone", "escreva o telefone",
              "modificar telefone para", "alterar telefone para", "modifique o telefone para", "coloque o telefone"],
    action: "Alterar telefone",
  },
  {
    id: "dictate-nascimento",
    prefixes: ["alterar nascimento para", "alterar data de nascimento para", "data de nascimento para", 
              "nascimento para", "escrever o nascimento", "escrever data de nascimento", "modificar data de nascimento para", 
              "modificar nascimento para", "trocar data de nascimento para", "mude data de nascimento para", 
              "mude nascimento para", "modifique a data de nascimente para", "modifique nascimento para",
              "coloque a data de nascimento de", "coleque o nascimento de", "coloque a data de nascimento para",
              "coloque o nascimento para"],
    action: "Alterar nascimento",
  },

  // Navegação entre campos de textos 
  {
    id: "next-field",
    phrases: ["proximo campo", "avancar campo", "avancar para o proximo", "vai pro proximo", 
              "ir para proximo", "avancar", "va para o proximo campo"],
    action: "Proximo campo",
  },
  {
    id: "prev-field",
    phrases: ["campo anterior", "voltar campo", "anterior", "retorna campo"],
    action: "Campo anterior",
  },
  {
    id: "focus-nome",
    phrases: ["ir para nome", "ir para o campo nome", "campo nome", "focar nome", "vai para nome", "focar no nome", "vai no nome"],
    action: "Ir para nome",
  },
  {
    id: "focus-email",
    phrases: ["ir para e-mail", "campo e-mail", "focar e-mail", "vai para e-mail"],
    action: "Ir para email",
  },
  {
    id: "focus-telefone",
    phrases: ["ir para telefone", "campo telefone", "focar telefone", "vai para telefone"],
    action: "Ir para telefone",
  },
  {
    id: "focus-nascimento",
    phrases: ["ir para nascimento", "ir para data de nascimento", "campo nascimento", "data de nascimento",
              "focar nascimento", "focar data de nascimento", "vai para o nascimento", "vai para data de nascimento"],
    action: "Ir para nascimento",
  },

  // Ações gerais
  {
    id: "toggle-edit",
    phrases: ["editar perfil", "cancelar edicao", "sair da edicao", "saia da edicao",
             "cancele"],
    action: "Editar perfil",
  },
  {
    id: "save-profile",
    phrases: ["salvar", "salvar perfil", "salvar o perfil"],
    action: "Salvar perfil",
  },
  {
    id: "toggle-password",
    phrases: ["trocar senha", "alterar senha", "modificar senha"],
    action: "Alterar senha",
  },
  {
    id: "update-password",
    phrases: ["atualizar senha"],
    action: "Atualizar senha",
  },
  {
    id: "toggle-theme",
    phrases: ["mudar tema", "trocar tema"],
    action: "Mudar tema",
  },
  {
    id: "scroll-down",
    phrases: ["rolar para baixo", "ir para baixo",],
    action: "Descer",
  },
  {
    id: "scroll-up",
    phrases: ["rolar para cima", "ir para cima"],
    action: "Subir",
  },
];