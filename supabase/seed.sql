insert into public.cities (name, region, latitude, longitude, trees_target, waste_target_kg)
values
  ('Lyon', 'Auvergne-Rhone-Alpes', 45.764043, 4.835659, 500, 1200),
  ('Bordeaux', 'Nouvelle-Aquitaine', 44.837789, -0.579180, 350, 900),
  ('Nantes', 'Pays de la Loire', 47.218371, -1.553621, 420, 700),
  ('Tunceli', 'Tunceli, Turquie', 39.108073, 39.547173, 2000, 0),
  ('Crosne', 'Ile-de-France, France', 48.718000, 2.463000, 0, 200)
on conflict do nothing;

with selected_cities as (
  select id, name from public.cities
)
insert into public.trees (city_id, species, planted_at, latitude, longitude, status, sponsor_name)
select id, 'Chene', date '2025-02-10', 45.760000, 4.840000, 'planted', 'Entreprise verte'
from selected_cities where name = 'Lyon'
union all
select id, 'Erable', date '2025-02-18', 44.840000, -0.580000, 'monitored', 'Collectif local'
from selected_cities where name = 'Bordeaux'
union all
select id, 'Pin sylvestre', date '2025-03-02', 47.220000, -1.560000, 'planned', 'Mairie'
from selected_cities where name = 'Nantes'
union all
select id, 'Cedre', date '2025-04-12', 39.108500, 39.548100, 'planned', 'Bebek Adi'
from selected_cities where name = 'Tunceli';

with selected_cities as (
  select id, name from public.cities
)

insert into public.cleanups (city_id, title, waste_collected_kg, cleanup_date)
select id, 'Nettoyage foret de Miribel', 320, date '2025-02-22'
from selected_cities where name = 'Lyon'
union all
select id, 'Collecte citoyenne parc forestier', 210, date '2025-03-01'
from selected_cities where name = 'Bordeaux'
union all
select id, 'Operation foret urbaine', 180, date '2025-03-08'
from selected_cities where name = 'Nantes'
union all
select id, 'Nettoyage urbain a Crosne', 200, date '2025-04-23'
from selected_cities where name = 'Crosne';
