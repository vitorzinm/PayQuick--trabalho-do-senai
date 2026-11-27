const request = require('supertest');
const app = require('./app');

describe('Suíte de Testes Automatizados - API PayQuick', () => {

  // ==========================================
  // TESTES DE USUÁRIOS
  // ==========================================
  describe('Recurso: /v1/usuarios', () => {
    
    it('Deve cadastrar um usuário válido com sucesso (Caminho Feliz)', async () => {
      const resposta = await request(app)
        .post('/v1/usuarios')
        .send({
          nome: 'Carlos Silva',
          email: 'carlos@email.com',
          cpf: '98765432100',
          idade: 30
        });

      expect(resposta.statusCode).toBe(201);
      expect(resposta.body).toHaveProperty('id');
      expect(resposta.body.nome).toBe('Carlos Silva');
    });

    it('Deve retornar 400 ao tentar cadastrar usuário menor de 18 anos (Detecta BUG-01)', async () => {
      const resposta = await request(app)
        .post('/v1/usuarios')
        .send({
          nome: 'João Menor',
          email: 'joao@email.com',
          cpf: '11122233344',
          idade: 15
        });

      // Na API com bug, esse teste vai FALHAR (receberá 201 em vez de 400)
      expect(resposta.statusCode).toBe(400);
    });

    it('Deve retornar 404 ao buscar um usuário inexistente (Detecta BUG-02)', async () => {
      const resposta = await request(app).get('/v1/usuarios/999');

      // Na API com bug, esse teste vai FALHAR (receberá 200 em vez de 404)
      expect(resposta.statusCode).toBe(404);
    });

    it('Deve retornar 404 ao tentar deletar usuário inexistente (Detecta BUG-04)', async () => {
      const resposta = await request(app).delete('/v1/usuarios/999');

      // Na API com bug, esse teste vai FALHAR (receberá 500 em vez de 404)
      expect(resposta.statusCode).toBe(404);
    });

  });

  // ==========================================
  // TESTES DE PAGAMENTOS
  // ==========================================
  describe('Recurso: /v1/pagamentos', () => {

    it('Deve retornar 400 ao criar pagamento com valor negativo (Detecta BUG-05)', async () => {
      const resposta = await request(app)
        .post('/v1/pagamentos')
        .send({
          usuario_id: 1,
          valor: -50.00
        });

      // Na API com bug, esse teste vai FALHAR (receberá 201 em vez de 400)
      expect(resposta.statusCode).toBe(400);
    });

    it('Deve retornar 400 ao atualizar pagamento com status inválido (Detecta BUG-07)', async () => {
      const resposta = await request(app)
        .put('/v1/pagamentos/101')
        .send({
          status: 'STATUS_INVENTADO'
        });

      // Na API com bug, esse teste vai FALHAR (receberá 200 em vez de 400)
      expect(resposta.statusCode).toBe(400);
    });

  });

});