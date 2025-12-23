-- Load Medical Facilities Seed Data
INSERT INTO co_so_kham_benh (
  "maCsyt", "tenCsyt", "diaChi", "soDienThoai", "email", 
  "website", "hotline", "giamDoc", "truongPhong", "moTa", 
  "loaiHinh", "isActive", "createdAt", "updatedAt"
) 
SELECT 
  data->>'maCsyt',
  data->>'tenCsyt',
  data->>'diaChi',
  data->>'soDienThoai',
  data->>'email',
  data->>'website',
  data->>'hotline',
  data->>'giamDoc',
  data->>'truongPhong',
  data->>'moTa',
  COALESCE(data->>'loaiHinh', 'Phòng khám'),
  COALESCE((data->>'isActive')::boolean, true),
  NOW(),
  NOW()
FROM (
  SELECT json_array_elements('[
