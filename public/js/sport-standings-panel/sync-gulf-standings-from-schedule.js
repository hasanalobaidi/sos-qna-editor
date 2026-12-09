window.QNA = window.QNA || {};

// Fetches official Gulf Cup 27 match results and computes group standings up to the given round.
window.QNA.syncGulfStandingsFromSchedule = async function syncGulfStandingsFromSchedule(roundNumber, force) {
  try {
    const url = '/api/league-fixtures?competition=' + encodeURIComponent('خليجي 27')
      + (force ? '&force=1' : '');
    const res = await fetch(url, { credentials: 'same-origin' });
    const data = await res.json();
    if (!data || !data.ok || !Array.isArray(data.fixtures)) {
      return { ok: false, error: (data && data.error) || 'تعذّر جلب جدول مباريات خليجي 27' };
    }

    let maxRound = parseInt(String(roundNumber || '').replace(/[^0-9]/g, ''), 10);
    if (!maxRound && typeof window.QNA.getCurrentGulfCupRound === 'function') {
      maxRound = parseInt(window.QNA.getCurrentGulfCupRound(data.fixtures), 10) || 1;
    } else if (!maxRound) {
      maxRound = 1;
    }

    const names = {
      ksa: 'السعودية', kuw: 'الكويت', irq: 'العراق', oma: 'عمان',
      qat: 'قطر', uae: 'الإمارات', bhr: 'البحرين', yem: 'اليمن'
    };
    const teamsG1 = ['ksa', 'kuw', 'irq', 'oma'];
    const teamsG2 = ['qat', 'uae', 'bhr', 'yem'];

    const calcGroup = (teamIds, groupName) => {
      const stats = {};
      teamIds.forEach(id => {
        stats[id] = { id, nameAr: names[id] || id, played: 0, won: 0, drawn: 0, lost: 0, forGoals: 0, against: 0, goalDiff: 0, points: 0 };
      });
      data.fixtures.forEach(m => {
        if (m.group !== groupName) return;
        const rNum = parseInt(String(m.round || '').replace(/[^0-9]/g, ''), 10) || 1;
        if (maxRound && rNum > maxRound) return;
        if (m.homeScore === null || m.awayScore === null) return;
        const h = stats[m.homeClubId];
        const a = stats[m.awayClubId];
        if (!h || !a) return;
        h.played++; a.played++;
        h.forGoals += Number(m.homeScore); h.against += Number(m.awayScore);
        a.forGoals += Number(m.awayScore); a.against += Number(m.homeScore);
        if (m.homeScore > m.awayScore) { h.won++; a.lost++; }
        else if (m.awayScore > m.homeScore) { a.won++; h.lost++; }
        else { h.drawn++; a.drawn++; }
      });
      teamIds.forEach(id => {
        const s = stats[id];
        s.goalDiff = s.forGoals - s.against;
        s.points = (s.won * 3) + s.drawn;
      });
      return teamIds.map(id => stats[id]).sort((a, b) =>
        (b.points - a.points) || (b.goalDiff - a.goalDiff) || (b.forGoals - a.forGoals)
      );
    };

    return {
      ok: true,
      round: String(maxRound),
      group1: calcGroup(teamsG1, 'Group A'),
      group2: calcGroup(teamsG2, 'Group B'),
      sourceName: data.sourceName || 'خليجي 27 — الموقع الرسمي',
      fetchedAt: data.fetchedAt || data.relayedAt || new Date().toISOString(),
      fixtures: data.fixtures
    };
  } catch (err) {
    return { ok: false, error: 'تعذّر الاتصال بمصدر مباريات خليجي 27' };
  }
};
