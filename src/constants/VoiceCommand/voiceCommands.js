export const PERFIL_VOICE_COMMANDS = [
  {
    id: 'dictate-nome',
    label: 'Alterar nome',
    prefixes: ['alterar nome para', 'mudar nome para', 'nome para', 'escrever nome'],
    action: 'SET_NOME',
  },
  {
    id: 'dictate-email',
    label: 'Alterar email',
    prefixes: ['alterar email para', 'mudar email para', 'email para', 'escrever email'],
    action: 'SET_EMAIL',
  },
  {
    id: 'dictate-telefone',
    label: 'Alterar telefone',
    prefixes: ['alterar telefone para', 'mudar telefone para', 'telefone para', 'escrever telefone'],
    action: 'SET_TELEFONE',
  },
  {
    id: 'dictate-nascimento',
    label: 'Alterar nascimento',
    prefixes: ['alterar nascimento para', 'data de nascimento para', 'nascimento para', 'escrever nascimento'],
    action: 'SET_NASCIMENTO',
  },
  {
    id: 'next-field',
    label: 'Próximo campo',
    phrases: ['proximo campo', 'avancar campo'],
    action: 'NEXT_FIELD',
  },
  {
    id: 'prev-field',
    label: 'Campo anterior',
    phrases: ['campo anterior', 'voltar campo'],
    action: 'PREV_FIELD',
  },
  {
    id: 'focus-nome',
    label: 'Ir para nome',
    phrases: ['ir para nome', 'campo nome', 'focar nome'],
    action: 'FOCUS_NOME',
  },
  {
    id: 'focus-email',
    label: 'Ir para email',
    phrases: ['ir para email', 'campo email', 'focar email'],
    action: 'FOCUS_EMAIL',
  },
  {
    id: 'focus-telefone',
    label: 'Ir para telefone',
    phrases: ['ir para telefone', 'campo telefone', 'focar telefone'],
    action: 'FOCUS_TELEFONE',
  },
  {
    id: 'focus-nascimento',
    label: 'Ir para nascimento',
    phrases: ['ir para nascimento', 'campo nascimento', 'data de nascimento', 'focar nascimento'],
    action: 'FOCUS_NASCIMENTO',
  },
  {
    id: 'toggle-edit',
    label: 'Alternar edição',
    phrases: ['editar perfil', 'cancelar', 'cancelar edicao'],
    action: 'TOGGLE_EDIT',
  },
  {
    id: 'save-profile',
    label: 'Salvar perfil',
    phrases: ['salvar', 'salvar perfil'],
    action: 'SAVE_PROFILE',
  },
  {
    id: 'toggle-password',
    label: 'Trocar senha',
    phrases: ['trocar senha', 'alterar senha'],
    action: 'TOGGLE_PASSWORD',
  },
  {
    id: 'update-password',
    label: 'Atualizar senha',
    phrases: ['atualizar senha', 'atualizar'],
    action: 'UPDATE_PASSWORD',
  },
  {
    id: 'scroll-down',
    label: 'Rolar para baixo',
    phrases: ['rolar para baixo', 'descer'],
    action: 'SCROLL_DOWN',
  },
  {
    id: 'scroll-up',
    label: 'Rolar para cima',
    phrases: ['rolar para cima', 'subir', 'topo'],
    action: 'SCROLL_UP',
  },
];

export const VOICE_COMMANDS = PERFIL_VOICE_COMMANDS;