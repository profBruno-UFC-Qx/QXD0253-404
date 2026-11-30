import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::aluno.aluno', ({ strapi }) => ({
  async delete(ctx) {
    const { id } = ctx.params;

    const emprestimosAbertos = await strapi.documents('api::emprestimo.emprestimo').count({
      filters: {
        aluno: { documentId: id },
        dataDevolucao: { $null: true },
      },
    });

    if (emprestimosAbertos > 0) {
      return ctx.badRequest('Não é possível excluir um aluno que possui livros emprestados.');
    }

    return super.delete(ctx);
  },
}));