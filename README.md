# Calmly – webová stránka v Nette

Web Calmly je postavený na PHP a frameworku Nette. Obsah stránky vykresluje Latte šablona, zatímco styly, JavaScript a obrázky jsou v adresáři `www`.

## Požadavky

- PHP 8.1 nebo novější
- Composer

## Spuštění

V kořeni projektu spusť:

```bash
composer install
php -S localhost:8000 -t www
```

Potom otevři `http://localhost:8000`. Veřejným kořenovým adresářem webserveru má být vždy `www`.

## Struktura

- `app/Bootstrap.php` – konfigurace aplikace a DI kontejneru
- `app/Presenters/HomepagePresenter.php` – presenter úvodní stránky
- `app/Presenters/templates/` – Latte šablony stránky a jejího layoutu
- `app/Router/RouterFactory.php` – směrování požadavků
- `config/common.neon` – konfigurace Nette
- `www/` – veřejný vstupní bod, CSS, JavaScript a obrázky
