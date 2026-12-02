const esperar = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function start() {
    console.log('Comienzo de mi script de ejecucion');
    for (let i = 1; i <= 10; i++) {
        await esperar(5000);
        console.log(i);
    }
    console.log('Fin de mi script de ejecucion');
}

start();
