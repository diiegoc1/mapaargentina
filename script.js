// Datos de las provincias argentinas
        const provinceData = {
            "ARE": {
                name: "Entre Ríos",
                capital: "Paraná",
                population: "1,360,443",
                area: "78,781 km²",
                density: "17.3 hab/km²",
                description: "Ubicada en la región mesopotámica, es conocida por sus termas y su producción citrícola."
            },
            "ARA": {
                name: "Salta",
                capital: "Salta",
                population: "1,440,672",
                area: "155,488 km²",
                density: "9.3 hab/km²",
                description: "Famosa por el Tren a las Nubes, sus viñedos de altura y la belleza de sus quebradas."
            },
            "ARY": {
                name: "Jujuy",
                capital: "San Salvador de Jujuy",
                population: "797,955",
                area: "53,219 km²",
                density: "15.0 hab/km²",
                description: "Conocida por la Quebrada de Humahuaca, declarada Patrimonio de la Humanidad por la UNESCO."
            },
            "ARP": {
                name: "Formosa",
                capital: "Formosa",
                population: "605,193",
                area: "72,066 km²",
                density: "8.4 hab/km²",
                description: "Ubicada en el noreste, limita con Paraguay y tiene una importante biodiversidad."
            },
            "ARN": {
                name: "Misiones",
                capital: "Posadas",
                population: "1,280,960",
                area: "29,801 km²",
                density: "43.0 hab/km²",
                description: "Hogar de las Cataratas del Iguazú, una de las Siete Maravillas Naturales del Mundo."
            },
            "ARH": {
                name: "Chaco",
                capital: "Resistencia",
                population: "1,191,338",
                area: "99,633 km²",
                density: "12.0 hab/km²",
                description: "Conocida como la 'Capital Nacional de las Esculturas' por sus numerosas obras en espacios públicos."
            },
            "ARW": {
                name: "Corrientes",
                capital: "Corrientes",
                population: "1,120,801",
                area: "88,199 km²",
                density: "12.7 hab/km²",
                description: "Famosa por su carnaval, el chamamé y los Esteros del Iberá, uno de los humedales más grandes del mundo."
            },
            "ARK": {
                name: "Catamarca",
                capital: "San Fernando del Valle de Catamarca",
                population: "415,438",
                area: "102,602 km²",
                density: "4.0 hab/km²",
                description: "Conocida por sus yacimientos arqueológicos, termas y la producción de nueces."
            },
            "ARF": {
                name: "La Rioja",
                capital: "La Rioja",
                population: "393,531",
                area: "89,680 km²",
                density: "4.4 hab/km²",
                description: "Famosa por su producción vitivinícola, especialmente del varietal Torrontés."
            },
            "ARJ": {
                name: "San Juan",
                capital: "San Juan",
                population: "781,217",
                area: "89,651 km²",
                density: "8.7 hab/km²",
                description: "Importante región vitivinícola y sede de observatorios astronómicos por su cielo despejado."
            },
            "ARM": {
                name: "Mendoza",
                capital: "Mendoza",
                population: "2,014,533",
                area: "148,827 km²",
                density: "13.5 hab/km²",
                description: "El corazón de la industria vitivinícola argentina, con el Aconcagua, la montaña más alta de América."
            },
            "ARQ": {
                name: "Neuquén",
                capital: "Neuquén",
                population: "726,590",
                area: "94,078 km²",
                density: "7.7 hab/km²",
                description: "Principal productor de petróleo y gas del país, con paisajes de montaña y lagos."
            },
            "ARU": {
                name: "Chubut",
                capital: "Rawson",
                population: "618,994",
                area: "224,686 km²",
                density: "2.8 hab/km²",
                description: "Hogar de la Península Valdés, santuario de ballenas franca austral, pingüinos y elefantes marinos."
            },
            "ARR": {
                name: "Río Negro",
                capital: "Viedma",
                population: "762,067",
                area: "203,013 km²",
                density: "3.8 hab/km²",
                description: "Famosa por la producción de manzanas y peras, y por los centros de esquí en Bariloche."
            },
            "ARZ": {
                name: "Santa Cruz",
                capital: "Río Gallegos",
                population: "365,698",
                area: "243,943 km²",
                density: "1.5 hab/km²",
                description: "Alberga el Glaciar Perito Moreno y importantes yacimientos petrolíferos."
            },
            "ARV": {
                name: "Tierra del Fuego",
                capital: "Ushuaia",
                population: "190,641",
                area: "21,571 km²",
                density: "8.8 hab/km²",
                description: "La ciudad de Ushuaia es conocida como 'el fin del mundo' y es un importante destino turístico."
            },
            "ARB": {
                name: "Buenos Aires",
                capital: "La Plata",
                population: "17,569,053",
                area: "307,571 km²",
                density: "57.1 hab/km²",
                description: "La provincia más poblada del país, con importante actividad industrial, agropecuaria y portuaria."
            },
            "ARC": {
                name: "Ciudad de Buenos Aires",
                capital: "Buenos Aires",
                population: "3,120,612",
                area: "203 km²",
                density: "15,372 hab/km²",
                description: "Capital federal de Argentina, principal centro cultural, económico y financiero del país."
            },
            "ARS": {
                name: "Santa Fe",
                capital: "Santa Fe",
                population: "3,556,522",
                area: "133,007 km²",
                density: "26.7 hab/km²",
                description: "Importante productor agrícola-ganadero, con puertos sobre el río Paraná."
            },
            "ART": {
                name: "Tucumán",
                capital: "San Miguel de Tucumán",
                population: "1,703,186",
                area: "22,524 km²",
                density: "75.6 hab/km²",
                description: "La provincia más pequeña pero más densamente poblada, conocida como 'El Jardín de la República'."
            },
            "ARG": {
                name: "Santiago del Estero",
                capital: "Santiago del Estero",
                population: "1,054,028",
                area: "136,351 km²",
                density: "7.7 hab/km²",
                description: "Considerada la provincia más antigua de Argentina, con ricas tradiciones folclóricas."
            },
            "ARD": {
                name: "San Luis",
                capital: "San Luis",
                population: "508,328",
                area: "76,748 km²",
                density: "6.6 hab/km²",
                description: "Con importantes parques naturales y desarrollo en tecnología e software."
            },
            "ARL": {
                name: "La Pampa",
                capital: "Santa Rosa",
                population: "366,022",
                area: "143,440 km²",
                density: "2.6 hab/km²",
                description: "Principalmente dedicada a la agricultura y ganadería, con vastas llanuras."
            },
            "ARX": {
                name: "Córdoba",
                capital: "Córdoba",
                population: "3,978,984",
                area: "165,321 km²",
                density: "24.1 hab/km²",
                description: "Famosa por sus sierras, universidades históricas y producción agrícola."
            }
        };

        // Agregar evento de clic a todas las provincias
        document.querySelectorAll('path').forEach(path => {
            path.addEventListener('click', function() {
                // Remover clase active de todas las provincias
                document.querySelectorAll('path').forEach(p => p.classList.remove('active'));
                
                // Agregar clase active a la provincia seleccionada
                this.classList.add('active');
                
                // Obtener el ID de la provincia
                const provinceId = this.id;
                
                // Obtener los datos de la provincia
                const province = provinceData[provinceId];
                
                // Actualizar la información en el cuadro lateral
                if (province) {
                    document.querySelector('.province-title').textContent = province.name;
                    document.querySelector('.province-info').innerHTML = `
                        <p><strong>Capital:</strong> ${province.capital}</p>
                        <p><strong>Población:</strong> ${province.population}</p>
                        <p><strong>Superficie:</strong> ${province.area}</p>
                        <p><strong>Densidad:</strong> ${province.density}</p>
                        <p><strong>Descripción:</strong> ${province.description}</p>
                    `;
                }
            });
        });