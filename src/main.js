import GeraCPF from './modules/GeraCPF';
import './assets/css/style.css';

const btnGenerate = document.querySelector('.btn-gerar');

btnGenerate.addEventListener('click', () => {
    const generate = new GeraCPF();
    const generatedCPF = document.querySelector('.cpf-gerado');
    if (generatedCPF) generatedCPF.innerHTML = generate.generateNewCPF();
});
