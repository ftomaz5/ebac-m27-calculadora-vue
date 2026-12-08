const { createApp } = Vue;

createApp({
    data() {
        return {
            numero1: 0,
            numero2: 0,
            operacao: 'soma'
        };
    },
    computed: {
        // Recalcula automaticamente sempre que um campo muda
        resultado() {
            const a = Number(this.numero1) || 0;
            const b = Number(this.numero2) || 0;

            switch (this.operacao) {
                case 'soma':
                    return a + b;
                case 'subtracao':
                    return a - b;
                case 'multiplicacao':
                    return a * b;
                case 'divisao':
                    return b === 0 ? 'Não é possível dividir por zero' : a / b;
                default:
                    return 0;
            }
        }
    }
}).mount('#app');
