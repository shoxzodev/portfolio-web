function FullStackLogo() {
    return (
        `
            <svg height=50 width=50 xmlns="http://www.w3.org/2000/svg" viewBox="200 150 200 285" width="400" height="570">
  <!-- Верхняя лента -->
  <polygon points="225,218 375,170 375,218 225,267" fill="#0288E3"/>

  <!-- Тёмный сгиб посередине -->
  <polygon points="225,267 302,242 375,265 300,289" fill="#0B5E96"/>

  <!-- Средняя лента -->
  <polygon points="225,312 375,265 375,313 272,346 225,358" fill="#0288E3"/>

  <!-- Маленький тёмный сгиб -->
  <polygon points="225,358 272,346 272,361" fill="#0B5E96"/>

  <!-- Нижняя ножка -->
  <polygon points="225,358 272,361 272,398 225,414" fill="#0288E3"/>
</svg>
        
        `
    )
};

export default FullStackLogo;