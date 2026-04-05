import { renderFormInformation, changeURLPush } from './client information/form.js'
const form = document.querySelector('.client-form');
export let clientInformation = {};

const saveInformation = () => {
  clientInformation.adSoyad = document.getElementById('ad-soyad').value;
  clientInformation.dogumTarihi = document.getElementById('dogum-tarihi').value;
  clientInformation.agirlik = document.getElementById('agirlik').value;
  clientInformation.boy = document.getElementById('boy').value;
  clientInformation.rahatsizlik = document.getElementById('rahatsizlik').value;
}


form.addEventListener('submit', (e) => {
  e.preventDefault();

  saveInformation();
  changeURLPush();
  renderFormInformation();


});



