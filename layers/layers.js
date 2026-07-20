ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:4258").setExtent([-5.894915, 36.502722, -5.821689, 36.540687]);
var wms_layers = [];


        var lyr_PNOAMximaActualidadXYZ_0 = new ol.layer.Tile({
            'title': 'PNOA Máxima Actualidad XYZ',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tms-pnoa-ma.idee.es/1.0.0/pnoa-ma/{z}/{x}/{-y}.jpeg'
            })
        });
var format_VialCDAU_1 = new ol.format.GeoJSON();
var features_VialCDAU_1 = format_VialCDAU_1.readFeatures(json_VialCDAU_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4258'});
var jsonSource_VialCDAU_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_VialCDAU_1.addFeatures(features_VialCDAU_1);
var lyr_VialCDAU_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_VialCDAU_1, 
                style: style_VialCDAU_1,
                popuplayertitle: 'Vial CDAU',
                interactive: true,
                title: '<img src="styles/legend/VialCDAU_1.png" /> Vial CDAU'
            });

lyr_PNOAMximaActualidadXYZ_0.setVisible(true);lyr_VialCDAU_1.setVisible(true);
var layersList = [lyr_PNOAMximaActualidadXYZ_0,lyr_VialCDAU_1];
lyr_VialCDAU_1.set('fieldAliases', {'ine_mun': 'ine_mun', 'nom_municipio': 'nom_municipio', 'id_vial': 'id_vial', 'ine_via': 'ine_via', 'nom_tip_via': 'nom_tip_via', 'nom_via': 'nom_via', 'nom_normalizado': 'nom_normalizado', 'descrip': 'descrip', 'fuente': 'fuente', 'genero': 'genero', 'categoria': 'categoria', 'tematica': 'tematica', });
lyr_VialCDAU_1.set('fieldImages', {'ine_mun': 'TextEdit', 'nom_municipio': 'TextEdit', 'id_vial': 'Range', 'ine_via': 'TextEdit', 'nom_tip_via': 'TextEdit', 'nom_via': 'TextEdit', 'nom_normalizado': 'TextEdit', 'descrip': 'TextEdit', 'fuente': 'TextEdit', 'genero': 'TextEdit', 'categoria': 'TextEdit', 'tematica': 'TextEdit', });
lyr_VialCDAU_1.set('fieldLabels', {'ine_mun': 'inline label - always visible', 'nom_municipio': 'inline label - always visible', 'id_vial': 'inline label - always visible', 'ine_via': 'inline label - always visible', 'nom_tip_via': 'inline label - always visible', 'nom_via': 'inline label - always visible', 'nom_normalizado': 'inline label - always visible', 'descrip': 'inline label - always visible', 'fuente': 'inline label - always visible', 'genero': 'inline label - always visible', 'categoria': 'inline label - always visible', 'tematica': 'inline label - always visible', });
lyr_VialCDAU_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});