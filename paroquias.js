/*
 * PLATAFORMA EJC · Cadastro das paróquias
 *
 * Cada paróquia tem um "slug" (o nome curto que vai no link) e a URL do
 * App da Web do Apps Script dela. O link da paróquia fica assim:
 *   https://ufrpeuast123-cmd.github.io/conectaejc/?p=rosario
 *
 * Para incluir uma paróquia nova, copie a linha do rosario, troque o slug
 * e a URL, e separe as linhas com vírgula.
 */
window.PLATAFORMA = {
  nome: 'ConectaEJC',
  paroquias: {
    rosario: { api: 'https://script.google.com/macros/s/AKfycbw9a56D5x0kia2uKF38TSrFVL9-xQ78_nzUhP0G2KEkjMSninCQcVEKOyXUmsx7pj4r/exec' }
  }
};
