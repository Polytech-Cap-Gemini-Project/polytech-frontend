import { Component, AfterViewInit, inject } from '@angular/core';
import * as L from 'leaflet';
// Remplace par le vrai nom de ton service qui récupère tes terrains/données
// import { TerrainService } from '../services/terrain.service';

@Component({
  selector: 'app-map',
  templateUrl: './map.html',
  styleUrl: './map.css'
})
export class MapComponent implements AfterViewInit {
  private map!: L.Map;
  // private terrainService = inject(TerrainService);

  ngAfterViewInit(): void {
    this.fixDefaultMarkerIcons();
    this.initMap();
    this.loadMarkers();
  }

  private fixDefaultMarkerIcons(): void {
    const iconDefault = L.icon({
      iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
      iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
      shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      shadowSize: [41, 41]
    });
    L.Marker.prototype.options.icon = iconDefault;
  }

  private initMap(): void {
    this.map = L.map('map', {
      center: [47.3941, 0.6848], // Coordonnées de Tours
      zoom: 12
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      minZoom: 3,
      attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(this.map);
  }

  private loadMarkers(): void {
    // Exemple : récupère tes terrains depuis ton backend Spring Boot
    /*
    this.terrainService.getAll().subscribe((terrains) => {
      terrains.forEach((terrain) => {
        // Adapte latitude / longitude et le nom selon ton modèle JSON
        L.marker([terrain.latitude, terrain.longitude])
          .addTo(this.map)
          .bindPopup(`<b>${terrain.nom}</b><br>${terrain.adresse || ''}`);
      });
    });
    */

    // Test rapide avec un marqueur sur Tours pour vérifier que ça marche :
    L.marker([47.3941, 0.6848])
      .addTo(this.map)
      .bindPopup('<b>Centre de Tours</b>');
  }
}
