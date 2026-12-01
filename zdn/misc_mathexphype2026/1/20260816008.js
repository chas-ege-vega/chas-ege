(function(){'use strict';

retryWhileError(function(){
	let prizes = [
		{
			weights: [100, 1000, 5000, 10000, 50000],
			divs: [100, 10, 2, 1, 1],
		},
		{
			weights: [50, 500, 2000, 10000, 50000],
			divs: [200, 20, 5, 1, 1],
		},
		{
			weights: [200, 1000, 5000, 50000, 100000],
			divs: [50, 10, 2, 1, 1],
		},
	].iz();

	let p = prizes.weights;
	let c0 = sluchch(300, 1200, prizes.divs[0]);
	let c1 = sluchch(80, 300, prizes.divs[1]);
	let c2 = sluchch(8, 120, prizes.divs[2]);
	let c3 = sluchch(2, 20, prizes.divs[3]);
	let c4 = sluchch(1, 8, prizes.divs[4]);

	let s = (prizes.weights[0]*c0 + prizes.weights[1]*c1 + prizes.weights[2]*c2 + prizes.weights[3]*c3 + prizes.weights[4]*c4) / 10000;

	let pStr = p.map(x => x.toLocaleString('ru-RU'));
	let cStr = [c0, c1, c2, c3, c4].map(x => x.toLocaleString('ru-RU'));

	let y = ['Ценность приза (в рублях)'].concat(pStr).tr('th');
	let z = [['Число лутбоксов с таким призом'].concat(cStr).tr()];
	let table = (y + z.soed()).vTabl();

	let preference = ['table', 'text'];
	let displayMode = getSelectedPreferenceFromList('misc_mathexphype2026_1_20260816008', preference);

	let condition = '';
	if(displayMode === 0){
		condition = table;
	} else {
		condition = `приз на ${p[0].rub()} выпал в ${chislitlx(c0, 'лутбокс', 'p')},<br/>` +
		            `приз на ${p[1].rub()} выпал в ${chislitlx(c1, 'лутбокс', 'p')},<br/>` +
		            `приз на ${p[2].rub()} выпал в ${chislitlx(c2, 'лутбокс', 'p')},<br/>` +
		            `приз на ${p[3].rub()} выпал в ${chislitlx(c3, 'лутбокс', 'p')},<br/>` +
		            `приз на ${p[4].rub()} выпал в ${chislitlx(c4, 'лутбокс', 'p')}.<br/>`;
	}

	let analys = `Математическое ожидание случайной величины равно сумме произведений её возможных значений на вероятности этих значений.<br/>` +
	             `Вероятность каждого приза равна отношению числа соответствующих лутбоксов к общему количеству лутбоксов (10 000).<br/>` +
	             `$$M(X) = ${pStr[0]} \\cdot ${cStr[0].texfrac(10000)} + ${pStr[1]} \\cdot ${cStr[1].texfrac(10000)} + ${pStr[2]} \\cdot ${cStr[2].texfrac(10000)} + ${pStr[3]} \\cdot ${cStr[3].texfrac(10000)} + ${pStr[4]} \\cdot ${cStr[4].texfrac(10000)} = ${s}$$`;

	NAtask.setTask({
		text: `Организаторы киберспортивного турнира раздали 10 000 лутбоксов участникам. Ценности призов в лутбоксах распределены следующим образом:<br/><br/>${condition}Найдите математическое ожидание величины «ценность приза в одном лутбоксе». Ответ дайте в рублях.`,
		answers: s,
		analys: analys,
		preference: [preference],
	});
	NAtask.modifiers.allDecimalsToStandard(true);
}, 2000);

})();
