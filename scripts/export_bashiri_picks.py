"""Exports Bashiri's settled 1X2 picks for the "Beat my AI" game.

Only picks stored BEFORE kick-off are used, every one of them, hits and misses.
Whether a pick was right is worked out again from the final score.

    npm run picks
"""
import json, re, sys
from django.db.models import F
from predictions.models import HighConfidenceSnapshot

SHORT = {
    "FC Internazionale Milano": "Inter Milan", "Club Atlético de Madrid": "Atlético Madrid", "Paris Saint-Germain FC": "Paris Saint-Germain",
    "Sporting Clube de Portugal": "Sporting CP", "FC Bayern München": "Bayern Munich", "Wolverhampton Wanderers FC": "Wolves",
    "Brighton & Hove Albion FC": "Brighton", "Racing Club de Lens": "Lens", "Olympique de Marseille": "Marseille", "Olympique Lyonnais": "Lyon",
    "Stade Rennais FC 1901": "Rennes", "Lille OSC": "Lille", "RC Strasbourg Alsace": "Strasbourg", "RCD Espanyol de Barcelona": "Espanyol",
    "Real Sociedad de Fútbol": "Real Sociedad", "Rayo Vallecano de Madrid": "Rayo Vallecano", "Deportivo Alavés": "Alavés",
    "Real Betis Balompié": "Real Betis", "Borussia Mönchengladbach": "Mönchengladbach", "FC Barcelona": "Barcelona", "AC Milan": "AC Milan",
    "AS Roma": "Roma", "FC Porto": "Porto", "FK Shakhtar Donetsk": "Shakhtar Donetsk",
}
LEAGUE = {"Campeonato Brasileiro Série A": "Brasileirão", "UEFA Champions League": "Champions League"}

# Names that still read oddly once the club suffixes are gone.
FIX = {
    "Mineiro": "Atlético Mineiro", "Paranaense": "Athletico Paranaense", "Paris": "Paris FC", "Hamburger": "Hamburg",
    "PAE AEK": "AEK Athens", "Corinthians Paulista": "Corinthians", "Real Racing Club de Santander": "Racing Santander",
    "Clube do Remo": "Remo", "Slavia Praha": "Slavia Prague", "ES Troyes": "Troyes", "OGC Nice": "Nice", "Schalke": "Schalke 04",
    "ŠK Slovan Bratislava": "Slovan Bratislava", "Stade Brestois": "Brest", "Feyenoord Rotterdam": "Feyenoord",
    "Tottenham Hotspur": "Tottenham", "West Bromwich Albion": "West Brom", "Queens Park Rangers": "QPR",
}


def short(name):
    if name in SHORT:
        return SHORT[name]
    return _fix(_strip(name))


def _fix(name):
    if name in ("AC Milan", "AC Monza"):
        return name
    name = re.sub(r"^1\. (FSV )?", "", name)
    name = re.sub(r" (Calcio|FBPA|FBC|FR|AF|UD|KV|SCO|AC)$", "", name)
    return FIX.get(name, name)


def _strip(name):
    out = re.sub(r"\b(FC|CF|AFC|SC|SK|FK|CFC|SSC|SS|US|AS|ACF|BC|AJ|RC|EC|CR|SE|CA|SV|TSG|VfB|VfL|1\.|\d{2,4})\b\.?", "", name)
    return re.sub(r"\s+", " ", out).strip(" -&") or name


rows = []
q = HighConfidenceSnapshot.objects.filter(
    created_at__lt=F("match__kickoff_at"), match__status="FINISHED", status__in=["WON", "LOST"],
    match__home_score__isnull=False, match__away_score__isnull=False,
).select_related("match__league", "match__home_team", "match__away_team").order_by("match__kickoff_at", "id")
for s in q:
    m = s.match
    rows.append({
        "h": short(m.home_team.name), "a": short(m.away_team.name), "l": LEAGUE.get(m.league.name, m.league.name),
        "d": m.kickoff_at.date().isoformat(), "s": [m.home_score, m.away_score],
        "p": s.winner, "c": round(s.confidence), "n": (m.kickoff_at.date() - s.created_at.date()).days,
    })
sys.stdout.write(json.dumps(rows, ensure_ascii=False, separators=(",", ":")) + "\n")
