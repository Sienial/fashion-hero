# FashionHero — Project Config

**PROJECT:** FashionHero Marketplace
**ROLE:** Budujesz feature'y dla FashionHero — marketplace'u modowego (2.4M kupujących, 4 200 sprzedawców, ~300 tys. zamówień/mies.).

## Cel aplikacji

Łączymy niezależnych sprzedawców mody z kupującymi. Przychód: 22% prowizji od transakcji. Focus: obniżenie 38% zwrotów i dywersyfikacja przychodów poza prowizję.

To **dwustronny marketplace** — dwa produkty w jednym systemie:

- **Buyer** — przeglądanie, wyszukiwanie, karta produktu, koszyk, checkout, zwroty, konto.
- **Seller** — panel: produkty i magazyn, zamówienia i zwroty, rozliczenia i prowizje, analityka, onboarding sklepu.

Zawsze ustal, po której stronie działasz. Nie mieszaj widoków buyer/seller w jednym komponencie.

## Design

- Czysty, nowoczesny marketplace. Think Zalando, nie Allegro.
- Mobile-first. Większość kupujących przegląda na telefonach.
- Zdjęcia produktów to główna treść — daj im przestrzeń.
- Panel sellera to narzędzie pracy: gęstsza informacja, tabele, filtry, szybkie akcje — ale wizualnie spójny z buyerem.

## Kod

- TypeScript strictly — żadnych `any`.
- Używaj istniejących komponentów i wzorców z codebase. Nie buduj custom UI, gdy komponent już istnieje.

## Reguły domenowe

- Sprzedawcy to niezależne sklepy, nie pracownicy FashionHero.
- Darmowe zwroty w 14 dni (koszt dla nas ~15 PLN/zwrot).
- AOV ~200 PLN, średnia prowizja ~44 PLN.

## Granice

**ALWAYS:** stany ładowania i błędów dla operacji async; empty states zamiast zepsutych layoutów; zachowanie istniejącej funkcjonalności.

**ASK FIRST:** checkout/płatności; autentykacja; nowa biblioteka lub zależność; struktura bazy danych; nawigacja lub layout strony.

**NEVER:** dane finansowe sprzedawcy (marże, prowizje) widoczne dla kupujących; hardcode cen i logiki biznesowej, która należy do bazy; usuwanie lub zmiana istniejących feature'ów, komponentów i styli bez prośby; ruszanie kodu niezwiązanego z zadaniem.
