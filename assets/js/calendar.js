// Fills the booking table. Each row: { time, court1: [Mo..So], court2: [Mo..So] }, "x" = booked.
// Leave out court2 when there is only one court.
function renderCalendar(rows) {
	document.querySelector('.calendar tbody').innerHTML = rows.map(({ time, court1, court2 }) => {
		const cells = court1.map((_, day) => {
			const booked = [court1, court2].flatMap((court, i) => court?.[day] === 'x' ? [i + 1] : []);
			if (!booked.length) return '<td></td>';
			const text = (court2 ? `Platz ${booked.join(' und ')} ` : '') + 'belegt';
			return `<td class="${booked.map(n => 'court' + n).join(' ')}"><span class="visually-hidden">${text}</span></td>`;
		});
		return `<tr><td>${time}</td>${cells.join('')}</tr>`;
	}).join('');
}
