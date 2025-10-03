function log(etapa) {
    return console.log(etapa + new Date().toLocaleTimeString())
}

function requisicaoSimulada(nome, tempoMs = 1500, deveFalhar = false) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (deveFalhar) {
                reject(new Error(`Falha em ${nome}`))
            } else {
                resolve(`${nome} concluída em ${tempoMs}ms`)
            }
        }, tempoMs)
    })
}
async function exemploThenCatch() {
    log("1. Etapa com Async Await");
    try {
        const resultado = requisicaoSimulada("Buscar Usuario", 2000);
        log("2. Resultado obtido com await" + resultado)

    } catch (error) {
        console.error(error.message)
    }
    log("3. Só roda depois do Await")
}

exemploThenCatch()
