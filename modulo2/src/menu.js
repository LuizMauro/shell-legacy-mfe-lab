const menus = [
  { to: '/', name: 'Saldo', exact: true, id: 'saldo' },
  { to: '/extrato', name: 'Extrato', exact: true, id: 'extrato' },
  { to: '/transferencia', name: 'Transferência', exact: true, id: 'transferencia' },
];

export const getMenus = () => menus;
