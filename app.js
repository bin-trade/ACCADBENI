/* PWA Beni — perception */
(function (root) {
  'use strict';
  const A = root.ACCAD, $ = (s) => document.querySelector(s);
  A.app = { site: 'BENI', role: 'PERCEPTION' };
  document.addEventListener('DOMContentLoaded', () => {
    A.common.init();
    $('#new-operation').addEventListener('click', () => A.common.openOperationForm('BENI'));
    $('#my-operations').addEventListener('click', () => A.common.openOperations());
    $('#reversements').addEventListener('click', () => A.common.openReversement());
  });
})(window);
