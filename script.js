const button = document.querySelector('button')
const logoValorAConverter = document.querySelector('.logo-moeda-a-converter')
const logoValorConvertido = document.querySelector('.logo-moeda-convertida')
const showValueToConvert = document.querySelector('.value-to-convert')
const showConvertedValue = document.querySelector('.converted-value')
const selectValueToConvert = document.querySelector('.select-value-to-convert')
const selectConvertedValue = document.querySelector('.select-converted-value')
const nameValueToConvert = document.querySelector('.moeda-a-converter')
const nameConvertedValue = document.querySelector('.moeda-convertida')



function convertValue() {
    const valueToConvert = document.querySelector('input').value
    const dolar = 5.39
    const euro = 6.35
    let convertedValue = null



    if (selectValueToConvert.value == 'real') {
        logoValorAConverter.src = './assets/real.png'
        nameValueToConvert.innerHTML = 'Real'
        showValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL"
        }).format(valueToConvert)
        if (selectConvertedValue.value == 'real') {
            logoValorConvertido.src = './assets/real.png'
            nameConvertedValue.innerHTML = 'Real'
            showConvertedValue.innerHTML = showValueToConvert.innerHTML
        }
        if (selectConvertedValue.value == 'dolar') {
            logoValorConvertido.src = './assets/dolar.png'
            nameConvertedValue.innerHTML = 'Dólar Americano'
            convertedValue = valueToConvert / dolar
            showConvertedValue.innerHTML = new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD'
            }).format(convertedValue)
        }
        if (selectConvertedValue.value == 'euro') {
            logoValorConvertido.src = './assets/euro.png'
            nameConvertedValue.innerHTML = 'Euro'
            convertedValue = valueToConvert / euro
            showConvertedValue.innerHTML = new Intl.NumberFormat('de-DE', {
                style: 'currency',
                currency: 'EUR'
            }).format(convertedValue)
        }
    }



    if (selectValueToConvert.value == 'dolar') {
        nameValueToConvert.innerHTML = 'Dólar Americano'
        logoValorAConverter.src = './assets/dolar.png'
        showValueToConvert.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(valueToConvert)
        if (selectConvertedValue.value == 'real') {
            logoValorConvertido.src = './assets/real.png'
            nameConvertedValue.innerHTML = 'Real'
            convertedValue = valueToConvert * dolar
            showConvertedValue.innerHTML = new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL"
            }).format(convertedValue)
        }
        if (selectConvertedValue.value == 'dolar') {
            logoValorConvertido.src = './assets/dolar.png'
            nameConvertedValue.innerHTML = 'Dólar Americano'
            showConvertedValue.innerHTML = showValueToConvert.innerHTML
        }
        if (selectConvertedValue.value == 'euro') {
            logoValorConvertido.src = './assets/euro.png'
            nameConvertedValue.innerHTML = 'Euro'
            convertedValue = valueToConvert * 0.85
            showConvertedValue.innerHTML = new Intl.NumberFormat('de-DE', {
                style: 'currency',
                currency: 'EUR'
            }).format(convertedValue)
        }
    }



    if (selectValueToConvert.value == 'euro') {
        logoValorAConverter.src = './assets/euro.png'
        nameValueToConvert.innerHTML = 'Euro'
        showValueToConvert.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(valueToConvert)
        if (selectConvertedValue.value == 'real') {
            logoValorConvertido.src = './assets/real.png'
            nameConvertedValue.innerHTML = 'Real'
            convertedValue = valueToConvert * euro
            showConvertedValue.innerHTML = new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL"
            }).format(convertedValue)
        }
        if (selectConvertedValue.value == 'dolar') {
            logoValorConvertido.src = './assets/dolar.png'
            nameConvertedValue.innerHTML = 'Dólar Americano'
            convertedValue = valueToConvert / 0.85
            showConvertedValue.innerHTML = new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD'
            }).format(convertedValue)
        }
        if (selectConvertedValue.value == 'euro') {
            logoValorConvertido.src = './assets/euro.png'
            nameConvertedValue.innerHTML = 'Euro'
            showConvertedValue.innerHTML = showValueToConvert.innerHTML
        }
    }
}



button.addEventListener('click', convertValue)



selectValueToConvert.addEventListener('change', function () {
    const valueToConvert = document.querySelector('input').value
    const dolar = 5.39
    const euro = 6.35
    let convertedValue = null



    if (selectValueToConvert.value == 'real') {
        logoValorAConverter.src = './assets/real.png'
        nameValueToConvert.innerHTML = 'Real'
        showValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL"
        }).format(valueToConvert)
        if (selectConvertedValue.value == 'real') {
            logoValorConvertido.src = './assets/real.png'
            nameConvertedValue.innerHTML = 'Real'
            showConvertedValue.innerHTML = showValueToConvert.innerHTML
        }
        if (selectConvertedValue.value == 'dolar') {
            logoValorConvertido.src = './assets/dolar.png'
            nameConvertedValue.innerHTML = 'Dólar Americano'
            convertedValue = valueToConvert / dolar
            showConvertedValue.innerHTML = new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD'
            }).format(convertedValue)
        }
        if (selectConvertedValue.value == 'euro') {
            logoValorConvertido.src = './assets/euro.png'
            nameConvertedValue.innerHTML = 'Euro'
            convertedValue = valueToConvert / euro
            showConvertedValue.innerHTML = new Intl.NumberFormat('de-DE', {
                style: 'currency',
                currency: 'EUR'
            }).format(convertedValue)
        }
    }



    if (selectValueToConvert.value == 'dolar') {
        nameValueToConvert.innerHTML = 'Dólar Americano'
        logoValorAConverter.src = './assets/dolar.png'
        showValueToConvert.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(valueToConvert)
        if (selectConvertedValue.value == 'real') {
            logoValorConvertido.src = './assets/real.png'
            nameConvertedValue.innerHTML = 'Real'
            convertedValue = valueToConvert * dolar
            showConvertedValue.innerHTML = new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL"
            }).format(convertedValue)
        }
        if (selectConvertedValue.value == 'dolar') {
            logoValorConvertido.src = './assets/dolar.png'
            nameConvertedValue.innerHTML = 'Dólar Americano'
            showConvertedValue.innerHTML = showValueToConvert.innerHTML
        }
        if (selectConvertedValue.value == 'euro') {
            logoValorConvertido.src = './assets/euro.png'
            nameConvertedValue.innerHTML = 'Euro'
            convertedValue = valueToConvert * 0.85
            showConvertedValue.innerHTML = new Intl.NumberFormat('de-DE', {
                style: 'currency',
                currency: 'EUR'
            }).format(convertedValue)
        }
    }



    if (selectValueToConvert.value == 'euro') {
        logoValorAConverter.src = './assets/euro.png'
        nameValueToConvert.innerHTML = 'Euro'
        showValueToConvert.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(valueToConvert)
        if (selectConvertedValue.value == 'real') {
            logoValorConvertido.src = './assets/real.png'
            nameConvertedValue.innerHTML = 'Real'
            convertedValue = valueToConvert * euro
            showConvertedValue.innerHTML = new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL"
            }).format(convertedValue)
        }
        if (selectConvertedValue.value == 'dolar') {
            logoValorConvertido.src = './assets/dolar.png'
            nameConvertedValue.innerHTML = 'Dólar Americano'
            convertedValue = valueToConvert / 0.85
            showConvertedValue.innerHTML = new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD'
            }).format(convertedValue)
        }
        if (selectConvertedValue.value == 'euro') {
            logoValorConvertido.src = './assets/euro.png'
            nameConvertedValue.innerHTML = 'Euro'
            showConvertedValue.innerHTML = showValueToConvert.innerHTML
        }
    }
})





selectConvertedValue.addEventListener('change', function () {
    const valueToConvert = document.querySelector('input').value
    const dolar = 5.39
    const euro = 6.35
    let convertedValue = null



    if (selectValueToConvert.value == 'real') {
        logoValorAConverter.src = './assets/real.png'
        nameValueToConvert.innerHTML = 'Real'
        showValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL"
        }).format(valueToConvert)
        if (selectConvertedValue.value == 'real') {
            logoValorConvertido.src = './assets/real.png'
            nameConvertedValue.innerHTML = 'Real'
            showConvertedValue.innerHTML = showValueToConvert.innerHTML
        }
        if (selectConvertedValue.value == 'dolar') {
            logoValorConvertido.src = './assets/dolar.png'
            nameConvertedValue.innerHTML = 'Dólar Americano'
            convertedValue = valueToConvert / dolar
            showConvertedValue.innerHTML = new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD'
            }).format(convertedValue)
        }
        if (selectConvertedValue.value == 'euro') {
            logoValorConvertido.src = './assets/euro.png'
            nameConvertedValue.innerHTML = 'Euro'
            convertedValue = valueToConvert / euro
            showConvertedValue.innerHTML = new Intl.NumberFormat('de-DE', {
                style: 'currency',
                currency: 'EUR'
            }).format(convertedValue)
        }
    }



    if (selectValueToConvert.value == 'dolar') {
        nameValueToConvert.innerHTML = 'Dólar Americano'
        logoValorAConverter.src = './assets/dolar.png'
        showValueToConvert.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(valueToConvert)
        if (selectConvertedValue.value == 'real') {
            logoValorConvertido.src = './assets/real.png'
            nameConvertedValue.innerHTML = 'Real'
            convertedValue = valueToConvert * dolar
            showConvertedValue.innerHTML = new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL"
            }).format(convertedValue)
        }
        if (selectConvertedValue.value == 'dolar') {
            logoValorConvertido.src = './assets/dolar.png'
            nameConvertedValue.innerHTML = 'Dólar Americano'
            showConvertedValue.innerHTML = showValueToConvert.innerHTML
        }
        if (selectConvertedValue.value == 'euro') {
            logoValorConvertido.src = './assets/euro.png'
            nameConvertedValue.innerHTML = 'Euro'
            convertedValue = valueToConvert * 0.85
            showConvertedValue.innerHTML = new Intl.NumberFormat('de-DE', {
                style: 'currency',
                currency: 'EUR'
            }).format(convertedValue)
        }
    }



    if (selectValueToConvert.value == 'euro') {
        logoValorAConverter.src = './assets/euro.png'
        nameValueToConvert.innerHTML = 'Euro'
        showValueToConvert.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(valueToConvert)
        if (selectConvertedValue.value == 'real') {
            logoValorConvertido.src = './assets/real.png'
            nameConvertedValue.innerHTML = 'Real'
            convertedValue = valueToConvert * euro
            showConvertedValue.innerHTML = new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL"
            }).format(convertedValue)
        }
        if (selectConvertedValue.value == 'dolar') {
            logoValorConvertido.src = './assets/dolar.png'
            nameConvertedValue.innerHTML = 'Dólar Americano'
            convertedValue = valueToConvert / 0.85
            showConvertedValue.innerHTML = new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD'
            }).format(convertedValue)
        }
        if (selectConvertedValue.value == 'euro') {
            logoValorConvertido.src = './assets/euro.png'
            nameConvertedValue.innerHTML = 'Euro'
            showConvertedValue.innerHTML = showValueToConvert.innerHTML
        }
    }
})