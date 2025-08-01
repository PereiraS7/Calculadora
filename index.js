function somar(){
    const n1 = Number(document.getElementById("num1").value);
    const n2 = Number(document.getElementById("num2").value);

    const soma = n1 + n2;

    document.getElementById("Resultado").textContent = "A soma é: " + soma;
}