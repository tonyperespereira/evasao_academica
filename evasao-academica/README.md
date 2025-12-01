# Evasão Acadêmica - Spring Boot + JPA + H2

Este projeto foi gerado a partir dos arquivos HTML fornecidos e do script SQL `evasao_academica.sql`.

## Tecnologias

- Spring Boot 3
- Spring Data JPA
- Banco de dados em memória H2
- API REST em `/api/students`
- Front-end estático em `src/main/resources/static`

## Como rodar

1. Certifique-se de ter **Java 17+** e **Maven** instalados.
2. No terminal, dentro da pasta do projeto:

```bash
mvn spring-boot:run
```

3. Acesse no navegador:

- http://localhost:8080/alunos.html
- http://localhost:8080/dashboard_evasao.html
- http://localhost:8080/relatorios.html
- http://localhost:8080/upload.html

4. A API de alunos estará em:

- `GET http://localhost:8080/api/students`
- `GET http://localhost:8080/api/students/{id}`
- `POST http://localhost:8080/api/students`
- `PUT http://localhost:8080/api/students/{id}`
- `DELETE http://localhost:8080/api/students/{id}`

O banco H2 estará disponível em:

- `http://localhost:8080/h2-console`
  - JDBC URL: `jdbc:h2:mem:evasao_db`
  - Usuário: `sa`
  - Senha: *(vazia)*
```
