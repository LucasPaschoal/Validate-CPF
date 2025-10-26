class ValidateCPF {
    constructor(cpf) {
        this.cpf = cpf;
        Object.defineProperty(this, 'clearCPF', {
            writable: false,
            enumerable: true,
            configurable: false,
            value: cpf.replace(/\D+/g, '')
        });
    }

    isSequence() {
        return this.clearCPF.charAt(0).repeat(this.clearCPF.length) === this.clearCPF;
    }

    generateNewCPF() {
        const cpfWithoutDigits = this.clearCPF.slice(0, -2);
        const digit1 = ValidateCPF.generateDigit(cpfWithoutDigits);
        const digit2 = ValidateCPF.generateDigit(cpfWithoutDigits + digit1);
        this.newCPF = cpfWithoutDigits + digit1 + digit2;
    }

    static generateDigit(cpfWithoutDigits) {
        let total = 0;
        let reverse = cpfWithoutDigits.length + 1;

        for (let numericalString of cpfWithoutDigits){            
            total += reverse * Number(numericalString);            
            reverse --;
        }
        
        const digit = 11 - (total %  11);
        return digit <= 9  ? String(digit) : '0';
    }

    validate() {
        if (!this.clearCPF) return false;
        if(typeof this.clearCPF !== 'string' ) return false;
        if(this.clearCPF.length !== 11) return false;
        if(this.isSequence()) return false;
        this.generateNewCPF();

        return this.newCPF === this.clearCPF;
    }
}

console.log('Valida CPF carregado!');

export default ValidateCPF;
