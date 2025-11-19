console.log("OLÁ, MUNDO!!!!!")

// Variáveis
// São caixinhas/espaços na memória do computador usados para armazenar dados
// Declarações: let e const
// var: jeito antigo de declarar uma variável. Hoje não usamos porque podem gerar erros

// Declarando uma variável:
//  declaração nomeDaVariavel = valor

// let -> cria uma variável que pode mudar durante o código.
// Ele permite que a gente reatribua o valor

let email = "flavinhodopneu@gmail.com"
// console.log(email)

// Para reatribuirmos o valor:
// nomeDaVariavel = novoValor

email = "luciaromao1234@gmail.com"
console.log(email)

// const -> cria uma variável que NÃO PODE mudar durante o código
const cpf = "123.456.789-10"
console.log(cpf)

// cpf = 089010980100 erro!!! não podem ser reatribuidas
// console.log(cpf)  

let nome_do_usuario = "Tony Stark"

// Formas de declarar o nome da variável
// nomeDaVariavel - camelCase (muito comum em javascript)
// nome_da_variavel - snake_case (muito comum em Python)
// NomeDaVariavel - PascalCase (muito comum em C# , Java , TypeScript , entre outros)

//-------Tipos de Dados------------

// STRING
let nome = "PAULO NEMETH" // String - Dado Textual
// Para definir uma string devemos usar " "  ' '  ` `
let aniversario = "26/11" // O número será ligo como texto (string)


// NUMBER
let idade = 41 // Number - Dado Numérico

// BOOLEAN - Valor booleano - Recebe true or false (verdadeiro ou falso)

let estudanteNoite = true

// UNDEFINED - Quando a variével foi criada, mas não recebeu nenhum valor

let certificado

// NULL - É um valor intencionalmente vazio

let acompanhamento = null //nulo