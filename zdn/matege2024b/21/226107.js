(function () {
    'use strict';

    // Проверка реализуемости набора степеней графом (теорема Гавела - Хакими).
    // В библиотеке такой функции нет, поэтому она локальна для шаблона.
    function isGraphicalSequence(degrees) {
        let sequence = degrees.slice().sort((x, y) => y - x);
        while (sequence.length && sequence[0] > 0) {
            let degree = sequence.shift();
            if (degree > sequence.length) {
                return false;
            }
            for (let i = 0; i < degree; i++) {
                sequence[i]--;
                if (sequence[i] < 0) {
                    return false;
                }
            }
            sequence.sort((x, y) => y - x);
        }
        return true;
    }

    retryWhileError(function () {
        NAinfo.requireApiVersion(0, 2);

        // Сумма степеней вершин графа договоров равна удвоенному числу рёбер.
        let firstCountries = sl(2, 7, 1);
        let otherCountries = 10 - firstCountries;

        let firstDegree = sl(2, 7, 1);
        let secondDegree = sl(2, 7, 1);

        let degrees = [];
        for (let i = 0; i < firstCountries; i++) {
            degrees.push(firstDegree);
        }
        for (let i = 0; i < otherCountries; i++) {
            degrees.push(secondDegree);
        }

        genAssert(firstDegree != secondDegree, 'Степени двух групп стран должны различаться');

        let sumDegrees = firstCountries * firstDegree + otherCountries * secondDegree;
        genAssert(sumDegrees.kratno(2), 'Сумма степеней должна быть чётной');
        genAssert(isGraphicalSequence(degrees), 'Набор степеней должен быть реализуем графом');

        // Числительные словами — ключи словаря lx (lib/lxchisl.js); падежные формы даёт sklonlxkand
        let numeral = { 2: 'две', 3: 'три', 4: 'четыре', 5: 'пять', 6: 'шесть', 7: 'семь', 8: 'восемь' };

        NAtask.setTask({
            text: 'Из десяти стран ' + numeral[firstCountries] + ' подписали договор о дружбе ровно с ' +
                sklonlxkand(numeral[firstDegree]).t + ' другими странами, а каждая из оставшихся ' +
                sklonlxkand(numeral[otherCountries]).r + ' — ровно с ' + sklonlxkand(numeral[secondDegree]).t + '. ' +
                'Сколько всего было подписано договоров?',
            answers: sumDegrees / 2,
        });
    }, 2000);
})();
//https://mathb-ege.sdamgia.ru/test?likes=226107
