/**
 * Фильтрация полей по значению select[name="type_val"].
 *
 * Алгоритм:
 * 1. Читаем выбранное value селекта «Тип».
 * 2. Обходим все элементы с атрибутом name (кроме самого селекта).
 * 3. Показываем блок (closest <p>), если name содержит выбранное value как подстроку.
 *
 * Альтернативы, не выбранные:
 * - jQuery — на странице уже есть, но для includes+closest достаточно vanilla DOM.
 * - CSS [name*="…"] — много правил или динамический <style>, хуже сопровождать.
 * - data-visible-for в HTML — требует правки разметки.
 * - Map type → names — дублирует name из HTML.
 * - RegExp — избыточно для цифр 1–5.
 *
 * Подключение: <script src="type-field-filter.js"></script>
 *
 * Сниппет для консоли браузера (на открытой testlist.html):
 * ---
 * (function () {
 *   var TYPE_SELECT_NAME = 'type_val';
 *   function applyTypeFieldFilter() {
 *     var select = document.querySelector('select[name="' + TYPE_SELECT_NAME + '"]');
 *     if (!select) return;
 *     var value = select.value;
 *     document.querySelectorAll('[name]').forEach(function (el) {
 *       if (el === select) return;
 *       var show = el.name.indexOf(value) !== -1;
 *       var block = el.closest('p') || el;
 *       block.style.display = show ? '' : 'none';
 *     });
 *   }
 *   var select = document.querySelector('select[name="' + TYPE_SELECT_NAME + '"]');
 *   if (!select) return;
 *   select.removeEventListener('change', applyTypeFieldFilter);
 *   select.addEventListener('change', applyTypeFieldFilter);
 *   applyTypeFieldFilter();
 * })();
 * ---
 */
(function () {
  var TYPE_SELECT_NAME = 'type_val';

  function applyTypeFieldFilter() {
    var select = document.querySelector('select[name="' + TYPE_SELECT_NAME + '"]');
    if (!select) return;

    var value = select.value;
    document.querySelectorAll('[name]').forEach(function (el) {
      if (el === select) return;
      var show = el.name.indexOf(value) !== -1;
      var block = el.closest('p') || el;
      block.style.display = show ? '' : 'none';
    });
  }

  function init() {
    var select = document.querySelector('select[name="' + TYPE_SELECT_NAME + '"]');
    if (!select) return;
    select.addEventListener('change', applyTypeFieldFilter);
    applyTypeFieldFilter();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
