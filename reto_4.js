// Los elfos han encontrado el código cifrado que protege la puerta del taller de Santa 🔐. El PIN tiene 4 dígitos, y está escondido dentro de bloques como estos:

// [1++][2-][3+][<]
// Escribe una función que descifre el PIN a partir del código.

// El código está formado por bloques entre corchetes [...] y cada bloque genera un dígito del PIN.

// Un bloque normal tiene la forma [nOP...], donde n es un número (0-9) y después puede haber una lista de operaciones (opcionales).

// Las operaciones se aplican en orden al número y son:

// + suma 1
// - resta 1
// El resultado siempre es un dígito (aritmética mod 10), por ejemplo 9 + 1 → 0 y 0 - 1 → 9.

// También existe el bloque especial [<], que repite el dígito del bloque anterior.

// Si al final hay menos de 4 dígitos, se debe devolver null.

// decodeSantaPin('[1++][2-][3+][<]')

let code = '[1++][2-][3+][<]'
console.log(code)

function decodeSantaPin(code) {
    let res = "";

    for (let pos = 0; pos < code.length; pos++) {
        console.log(pos)
        console.log(code[pos])
        let val = code[pos];
        if (!isNaN(val)) {
            val = Number(val);

            for (let i = pos + 1; i < code.length; i++) {
                if (code[i] === "+") {
                    val += 1;
                } else if (code[i] === "-") {
                    val -= 1;
                } else if (code[i] === "]") {
                    if (val > 9) {
                        res = res + String(val % 10);
                        break;
                    } else if (val < 0) {
                        console.log(res)
                        res = res + String((val + 10) % 10);
                        break;
                    }
                }
            }
        } else if (val === "<") {
            res = res + res[res.length - 1];
        }
    }

    return res;
}

console.log(decodeSantaPin(code))  