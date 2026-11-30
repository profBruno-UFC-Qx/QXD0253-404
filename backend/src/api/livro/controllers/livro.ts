import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::livro.livro', ({ strapi }) => ({
  async find(ctx) {
    const { data, meta } = await super.find(ctx);
    for (const livro of data as any[]) {
      const abertos = await strapi.documents('api::emprestimo.emprestimo').count({
        filters: {
          livro: { documentId: livro.documentId },
          dataDevolucao: { $null: true },
        },
      });
      livro.disponiveis = livro.quantidade - abertos;
    }
    return { data, meta };
  },
}));