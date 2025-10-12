function Data() {
  //lay data ve
  const route = {
    type: "Feature",
    properties: {},
    geometry: {
      type: "LineString",
      coordinates: [[106.68847, 10.76731]],
    },
  };
  //
  let DistanceList = {};
  let arr = route.geometry.coordinates;
  for (let i = 0; i < arr.length() - 1; i++) {
    for (let j = i + 1; j < arr.length(); j++) {
      let key = arr[i][0] + arr[i][1] + arr[j][0] + arr[j][1];
      DistanceList.key = haversineDistance(
        arr[i][0],
        arr[i][1],
        arr[j][0],
        arr[j][1]
      );
    }

  }
  return DistanceList;
}

function Dijkastra() { 
 let DistanceList=Data();

}
function haversineDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Bán kính Trái Đất tính bằng km

  // Chuyển độ sang radian
  const toRad = (deg) => (deg * Math.PI) / 180;

  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const rLat1 = toRad(lat1);
  const rLat2 = toRad(lat2);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rLat1) * Math.cos(rLat2) * Math.sin(dLon / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  const distance = R * c; // Khoảng cách tính bằng km
  const route = lat1 + lon1 + lat2 + lon2;
  return distance;
}
