const body = document.querySelector('body');
import { clientInformation } from "../index.js";

export const changeURLPush = () => {
  const newURL = window.location.pathname + "?page=2";
  history.pushState({ page: 2 }, "Page 2", newURL);
  // alert("URL updated using pushState. Page didn't reload.")
}

export const renderFormInformation = () => {
  const html = `
    <h2>Danisan Bilgileri</h2>

        <div class="ozet">
            <div><strong>Ad Soyad:</strong> ${clientInformation.adSoyad || 'Veri yok'}</div>
            <div><strong>Doğum Tarihi:</strong> ${clientInformation.dogumTarihi || 'Veri yok'}</div>
            <div><strong>Ağırlık:</strong> ${clientInformation.agirlik || 'Veri yok'}</div>
            <div><strong>Boy:</strong> ${clientInformation.boy || 'Veri yok'}</div>
            <div><strong>Rahatsızlık:</strong> ${clientInformation.rahatsizlik || 'Veri yok'}</div>

        </div>
       
        <button type="submit" class"undo-button">Geri</button>
  `
  body.innerHTML = `${html}`;

  // const undoBtn = document.querySelector('.undo-button');

  // undoBtn.addEventListener('click', () => {
  //   history.back();
  // });
}
