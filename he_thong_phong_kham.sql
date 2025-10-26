-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Máy chủ: 127.0.0.1
-- Thời gian đã tạo: Th10 26, 2025 lúc 07:03 PM
-- Phiên bản máy phục vụ: 10.4.32-MariaDB
-- Phiên bản PHP: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Cơ sở dữ liệu: `he_thong_phong_kham`
--

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `bac_si`
--

CREATE TABLE `bac_si` (
  `Ma_bac_si` int(11) NOT NULL,
  `Ho_ten` varchar(100) DEFAULT NULL,
  `Ngay_sinh` date DEFAULT NULL,
  `SDT` varchar(20) DEFAULT NULL,
  `Email` varchar(100) DEFAULT NULL,
  `Dia_chi` varchar(255) DEFAULT NULL,
  `Trinh_do` varchar(100) DEFAULT NULL,
  `So_chung_chi` varchar(50) DEFAULT NULL,
  `Ma_co_so` int(11) DEFAULT NULL,
  `Mat_khau_TK` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `bao_hiem_y_te`
--

CREATE TABLE `bao_hiem_y_te` (
  `Ma_BHYT` int(11) NOT NULL,
  `Ngay_cap` date DEFAULT NULL,
  `Ngay_het_han` date DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `benh_an`
--

CREATE TABLE `benh_an` (
  `Ma_benh_an` int(11) NOT NULL,
  `Ma_KCB` int(11) DEFAULT NULL,
  `Ma_luot_kham` int(11) DEFAULT NULL,
  `Ma_chuyen_khoa` int(11) DEFAULT NULL,
  `Ma_chuan_doan_benh` varchar(50) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `chi_dinh_dich_vu`
--

CREATE TABLE `chi_dinh_dich_vu` (
  `Ma_cd` int(11) NOT NULL,
  `Ma_luot_kham` int(11) DEFAULT NULL,
  `Ma_dv` int(11) DEFAULT NULL,
  `Ma_xet_nghiem` int(11) DEFAULT NULL,
  `Ma_thu_thuat` int(11) DEFAULT NULL,
  `Tham_do_cn` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `chuyen_khoa`
--

CREATE TABLE `chuyen_khoa` (
  `Ma_chuyen_khoa` int(11) NOT NULL,
  `Ten_chuyen_khoa` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `co_so_kham_benh`
--

CREATE TABLE `co_so_kham_benh` (
  `Ma_co_so` int(11) NOT NULL,
  `Ten_co_so` varchar(255) DEFAULT NULL,
  `Dia_chi` varchar(255) DEFAULT NULL,
  `SDT` varchar(20) DEFAULT NULL,
  `Email` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `dan_toc`
--

CREATE TABLE `dan_toc` (
  `Ma_dan_toc` int(11) NOT NULL,
  `Ten_dan_toc` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `dich_vu`
--

CREATE TABLE `dich_vu` (
  `Ma_dv` int(11) NOT NULL,
  `Ten_dich_vu` varchar(255) DEFAULT NULL,
  `Don_gia` decimal(12,2) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `doi_tuong_kcb`
--

CREATE TABLE `doi_tuong_kcb` (
  `Ma_doi_tuong` int(11) NOT NULL,
  `Loai_hinh_kham_benh` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `don_thuoc`
--

CREATE TABLE `don_thuoc` (
  `Ma_don` int(11) NOT NULL,
  `Ngay_ke` date DEFAULT NULL,
  `Luu_y` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `giam_ho`
--

CREATE TABLE `giam_ho` (
  `Ma_giam_ho` int(11) NOT NULL,
  `Ho_ten` varchar(100) DEFAULT NULL,
  `SDT` varchar(20) DEFAULT NULL,
  `Dia_chi` varchar(255) DEFAULT NULL,
  `Moi_quan_he` varchar(30) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `ho_so_benh_nhan`
--

CREATE TABLE `ho_so_benh_nhan` (
  `Ma_KCB` int(11) NOT NULL,
  `Ho_ten` varchar(100) NOT NULL,
  `Ngay_sinh` date DEFAULT NULL,
  `SDT` varchar(20) DEFAULT NULL,
  `Gioi_tinh` enum('Nam','Nữ','Khác') DEFAULT NULL,
  `Dia_chi` varchar(255) DEFAULT NULL,
  `Nghe_nghiep` varchar(255) DEFAULT NULL,
  `Ma_xa` int(11) DEFAULT NULL,
  `Ma_dan_toc` int(11) DEFAULT NULL,
  `Ma_quoc_tich` int(11) DEFAULT NULL,
  `Ma_doi_tuong` int(11) DEFAULT NULL,
  `Ma_BHYT` int(11) DEFAULT NULL,
  `Ma_giam_ho` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `huyen`
--

CREATE TABLE `huyen` (
  `Ma_huyen` int(11) NOT NULL,
  `Ten_huyen` varchar(100) NOT NULL,
  `Ma_tinh` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `kcb_ban_dau`
--

CREATE TABLE `kcb_ban_dau` (
  `Ma_KCB` int(11) NOT NULL,
  `Ten_co_so` varchar(255) DEFAULT NULL,
  `Dia_chi` varchar(255) DEFAULT NULL,
  `SDT` varchar(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `ket_qua_xet_nghiem`
--

CREATE TABLE `ket_qua_xet_nghiem` (
  `Ma_xet_nghiem` int(11) NOT NULL,
  `Mo_ta_ket_qua` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `ke_don`
--

CREATE TABLE `ke_don` (
  `Ma_ke_don` int(11) NOT NULL,
  `Ma_don` int(11) DEFAULT NULL,
  `Ngay_ke` date DEFAULT NULL,
  `Ma_bac_si` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `lam_viec`
--

CREATE TABLE `lam_viec` (
  `Ma_dinh_danh_theo_co_so` int(11) NOT NULL,
  `Ma_bac_si` int(11) DEFAULT NULL,
  `Ma_co_so` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `loai_hinh_kham`
--

CREATE TABLE `loai_hinh_kham` (
  `Ma_loai_kham` int(11) NOT NULL,
  `Ten_loai_kham` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `quoc_tich`
--

CREATE TABLE `quoc_tich` (
  `Ma_quoc_tich` int(11) NOT NULL,
  `Ten_quoc_tich` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `tai_lieu_xet_nghiem`
--

CREATE TABLE `tai_lieu_xet_nghiem` (
  `Ma_tai_lieu` int(11) NOT NULL,
  `Ten_tai_lieu` varchar(255) DEFAULT NULL,
  `Duong_dan` varchar(255) DEFAULT NULL,
  `Ma_xet_nghiem` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `thong_tin_kham`
--

CREATE TABLE `thong_tin_kham` (
  `Ma_luot_kham` int(11) NOT NULL,
  `Ma_KCB` int(11) NOT NULL,
  `Ma_bac_si` int(11) DEFAULT NULL,
  `Ma_loai_kham` int(11) DEFAULT NULL,
  `Ma_chuyen_khoa` int(11) DEFAULT NULL,
  `Ngay_kham` datetime DEFAULT NULL,
  `Ly_do_kham` varchar(255) DEFAULT NULL,
  `Benh_su` varchar(255) DEFAULT NULL,
  `Tien_su` varchar(255) DEFAULT NULL,
  `Tien_su_gd` varchar(255) DEFAULT NULL,
  `Di_ung_thuoc` varchar(255) DEFAULT NULL,
  `Di_ung` varchar(255) DEFAULT NULL,
  `Nhip_mach` int(11) DEFAULT NULL,
  `Nhip_tho` int(11) DEFAULT NULL,
  `Nhiet_do` float DEFAULT NULL,
  `Huyet_ap` varchar(20) DEFAULT NULL,
  `Can_nang` float DEFAULT NULL,
  `Chieu_cao` float DEFAULT NULL,
  `BMI` float DEFAULT NULL,
  `Chuan_doan` varchar(255) DEFAULT NULL,
  `Ket_luan` varchar(255) DEFAULT NULL,
  `Phuong_phap_dieu_tri` varchar(255) DEFAULT NULL,
  `Loi_dan` varchar(255) DEFAULT NULL,
  `Ket_qua_dieu_tri` varchar(255) DEFAULT NULL,
  `Tinh_trang_ra_vien` varchar(255) DEFAULT NULL,
  `Lich_tai_kham` date DEFAULT NULL,
  `Ma_don_thuoc` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `thuoc`
--

CREATE TABLE `thuoc` (
  `Ma_thuoc` int(11) NOT NULL,
  `Ten_thuoc` varchar(255) DEFAULT NULL,
  `Hop_chat_chinh` varchar(255) DEFAULT NULL,
  `Don_vi` varchar(50) DEFAULT NULL,
  `Gia` decimal(12,2) DEFAULT NULL,
  `Cach_dung` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `thuoc_dieu_tri`
--

CREATE TABLE `thuoc_dieu_tri` (
  `Ma_thuoc` int(11) NOT NULL,
  `Ma_don` int(11) NOT NULL,
  `So_luong` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `thu_thuat_xet_nghiem`
--

CREATE TABLE `thu_thuat_xet_nghiem` (
  `Ma_thu_thuat` int(11) NOT NULL,
  `Ten_thu_thuat` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `tinh`
--

CREATE TABLE `tinh` (
  `Ma_tinh` int(11) NOT NULL,
  `Ten_tinh` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `xa`
--

CREATE TABLE `xa` (
  `Ma_xa` int(11) NOT NULL,
  `Ten_xa` varchar(100) NOT NULL,
  `Ma_huyen` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Chỉ mục cho các bảng đã đổ
--

--
-- Chỉ mục cho bảng `bac_si`
--
ALTER TABLE `bac_si`
  ADD PRIMARY KEY (`Ma_bac_si`),
  ADD KEY `Ma_co_so` (`Ma_co_so`);

--
-- Chỉ mục cho bảng `bao_hiem_y_te`
--
ALTER TABLE `bao_hiem_y_te`
  ADD PRIMARY KEY (`Ma_BHYT`);

--
-- Chỉ mục cho bảng `benh_an`
--
ALTER TABLE `benh_an`
  ADD PRIMARY KEY (`Ma_benh_an`),
  ADD KEY `Ma_KCB` (`Ma_KCB`),
  ADD KEY `Ma_luot_kham` (`Ma_luot_kham`),
  ADD KEY `Ma_chuyen_khoa` (`Ma_chuyen_khoa`);

--
-- Chỉ mục cho bảng `chi_dinh_dich_vu`
--
ALTER TABLE `chi_dinh_dich_vu`
  ADD PRIMARY KEY (`Ma_cd`),
  ADD KEY `Ma_luot_kham` (`Ma_luot_kham`),
  ADD KEY `Ma_dv` (`Ma_dv`),
  ADD KEY `Ma_thu_thuat` (`Ma_thu_thuat`),
  ADD KEY `Ma_xet_nghiem` (`Ma_xet_nghiem`);

--
-- Chỉ mục cho bảng `chuyen_khoa`
--
ALTER TABLE `chuyen_khoa`
  ADD PRIMARY KEY (`Ma_chuyen_khoa`);

--
-- Chỉ mục cho bảng `co_so_kham_benh`
--
ALTER TABLE `co_so_kham_benh`
  ADD PRIMARY KEY (`Ma_co_so`);

--
-- Chỉ mục cho bảng `dan_toc`
--
ALTER TABLE `dan_toc`
  ADD PRIMARY KEY (`Ma_dan_toc`);

--
-- Chỉ mục cho bảng `dich_vu`
--
ALTER TABLE `dich_vu`
  ADD PRIMARY KEY (`Ma_dv`);

--
-- Chỉ mục cho bảng `doi_tuong_kcb`
--
ALTER TABLE `doi_tuong_kcb`
  ADD PRIMARY KEY (`Ma_doi_tuong`);

--
-- Chỉ mục cho bảng `don_thuoc`
--
ALTER TABLE `don_thuoc`
  ADD PRIMARY KEY (`Ma_don`);

--
-- Chỉ mục cho bảng `giam_ho`
--
ALTER TABLE `giam_ho`
  ADD PRIMARY KEY (`Ma_giam_ho`);

--
-- Chỉ mục cho bảng `ho_so_benh_nhan`
--
ALTER TABLE `ho_so_benh_nhan`
  ADD PRIMARY KEY (`Ma_KCB`),
  ADD KEY `Ma_xa` (`Ma_xa`),
  ADD KEY `Ma_dan_toc` (`Ma_dan_toc`),
  ADD KEY `Ma_quoc_tich` (`Ma_quoc_tich`),
  ADD KEY `Ma_doi_tuong` (`Ma_doi_tuong`),
  ADD KEY `Ma_BHYT` (`Ma_BHYT`),
  ADD KEY `Ma_giam_ho` (`Ma_giam_ho`);

--
-- Chỉ mục cho bảng `huyen`
--
ALTER TABLE `huyen`
  ADD PRIMARY KEY (`Ma_huyen`),
  ADD KEY `Ma_tinh` (`Ma_tinh`);

--
-- Chỉ mục cho bảng `kcb_ban_dau`
--
ALTER TABLE `kcb_ban_dau`
  ADD PRIMARY KEY (`Ma_KCB`);

--
-- Chỉ mục cho bảng `ket_qua_xet_nghiem`
--
ALTER TABLE `ket_qua_xet_nghiem`
  ADD PRIMARY KEY (`Ma_xet_nghiem`);

--
-- Chỉ mục cho bảng `ke_don`
--
ALTER TABLE `ke_don`
  ADD PRIMARY KEY (`Ma_ke_don`),
  ADD KEY `Ma_don` (`Ma_don`),
  ADD KEY `Ma_bac_si` (`Ma_bac_si`);

--
-- Chỉ mục cho bảng `lam_viec`
--
ALTER TABLE `lam_viec`
  ADD PRIMARY KEY (`Ma_dinh_danh_theo_co_so`),
  ADD KEY `Ma_bac_si` (`Ma_bac_si`),
  ADD KEY `Ma_co_so` (`Ma_co_so`);

--
-- Chỉ mục cho bảng `loai_hinh_kham`
--
ALTER TABLE `loai_hinh_kham`
  ADD PRIMARY KEY (`Ma_loai_kham`);

--
-- Chỉ mục cho bảng `quoc_tich`
--
ALTER TABLE `quoc_tich`
  ADD PRIMARY KEY (`Ma_quoc_tich`);

--
-- Chỉ mục cho bảng `tai_lieu_xet_nghiem`
--
ALTER TABLE `tai_lieu_xet_nghiem`
  ADD PRIMARY KEY (`Ma_tai_lieu`),
  ADD UNIQUE KEY `Ma_xet_nghiem` (`Ma_xet_nghiem`);

--
-- Chỉ mục cho bảng `thong_tin_kham`
--
ALTER TABLE `thong_tin_kham`
  ADD PRIMARY KEY (`Ma_luot_kham`),
  ADD KEY `Ma_KCB` (`Ma_KCB`),
  ADD KEY `Ma_bac_si` (`Ma_bac_si`),
  ADD KEY `Ma_loai_kham` (`Ma_loai_kham`),
  ADD KEY `Ma_chuyen_khoa` (`Ma_chuyen_khoa`),
  ADD KEY `Ma_don_thuoc` (`Ma_don_thuoc`);

--
-- Chỉ mục cho bảng `thuoc`
--
ALTER TABLE `thuoc`
  ADD PRIMARY KEY (`Ma_thuoc`);

--
-- Chỉ mục cho bảng `thuoc_dieu_tri`
--
ALTER TABLE `thuoc_dieu_tri`
  ADD PRIMARY KEY (`Ma_thuoc`,`Ma_don`),
  ADD KEY `Ma_don` (`Ma_don`);

--
-- Chỉ mục cho bảng `thu_thuat_xet_nghiem`
--
ALTER TABLE `thu_thuat_xet_nghiem`
  ADD PRIMARY KEY (`Ma_thu_thuat`);

--
-- Chỉ mục cho bảng `tinh`
--
ALTER TABLE `tinh`
  ADD PRIMARY KEY (`Ma_tinh`);

--
-- Chỉ mục cho bảng `xa`
--
ALTER TABLE `xa`
  ADD PRIMARY KEY (`Ma_xa`),
  ADD KEY `Ma_huyen` (`Ma_huyen`);

--
-- AUTO_INCREMENT cho các bảng đã đổ
--

--
-- AUTO_INCREMENT cho bảng `bac_si`
--
ALTER TABLE `bac_si`
  MODIFY `Ma_bac_si` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `bao_hiem_y_te`
--
ALTER TABLE `bao_hiem_y_te`
  MODIFY `Ma_BHYT` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `benh_an`
--
ALTER TABLE `benh_an`
  MODIFY `Ma_benh_an` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `chi_dinh_dich_vu`
--
ALTER TABLE `chi_dinh_dich_vu`
  MODIFY `Ma_cd` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `chuyen_khoa`
--
ALTER TABLE `chuyen_khoa`
  MODIFY `Ma_chuyen_khoa` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `co_so_kham_benh`
--
ALTER TABLE `co_so_kham_benh`
  MODIFY `Ma_co_so` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `dan_toc`
--
ALTER TABLE `dan_toc`
  MODIFY `Ma_dan_toc` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `dich_vu`
--
ALTER TABLE `dich_vu`
  MODIFY `Ma_dv` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `doi_tuong_kcb`
--
ALTER TABLE `doi_tuong_kcb`
  MODIFY `Ma_doi_tuong` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `don_thuoc`
--
ALTER TABLE `don_thuoc`
  MODIFY `Ma_don` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `giam_ho`
--
ALTER TABLE `giam_ho`
  MODIFY `Ma_giam_ho` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `ho_so_benh_nhan`
--
ALTER TABLE `ho_so_benh_nhan`
  MODIFY `Ma_KCB` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `huyen`
--
ALTER TABLE `huyen`
  MODIFY `Ma_huyen` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `ket_qua_xet_nghiem`
--
ALTER TABLE `ket_qua_xet_nghiem`
  MODIFY `Ma_xet_nghiem` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `ke_don`
--
ALTER TABLE `ke_don`
  MODIFY `Ma_ke_don` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `lam_viec`
--
ALTER TABLE `lam_viec`
  MODIFY `Ma_dinh_danh_theo_co_so` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `loai_hinh_kham`
--
ALTER TABLE `loai_hinh_kham`
  MODIFY `Ma_loai_kham` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `quoc_tich`
--
ALTER TABLE `quoc_tich`
  MODIFY `Ma_quoc_tich` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `tai_lieu_xet_nghiem`
--
ALTER TABLE `tai_lieu_xet_nghiem`
  MODIFY `Ma_tai_lieu` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `thong_tin_kham`
--
ALTER TABLE `thong_tin_kham`
  MODIFY `Ma_luot_kham` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `thuoc`
--
ALTER TABLE `thuoc`
  MODIFY `Ma_thuoc` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `thu_thuat_xet_nghiem`
--
ALTER TABLE `thu_thuat_xet_nghiem`
  MODIFY `Ma_thu_thuat` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `tinh`
--
ALTER TABLE `tinh`
  MODIFY `Ma_tinh` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `xa`
--
ALTER TABLE `xa`
  MODIFY `Ma_xa` int(11) NOT NULL AUTO_INCREMENT;

--
-- Các ràng buộc cho các bảng đã đổ
--

--
-- Các ràng buộc cho bảng `bac_si`
--
ALTER TABLE `bac_si`
  ADD CONSTRAINT `bac_si_ibfk_1` FOREIGN KEY (`Ma_co_so`) REFERENCES `co_so_kham_benh` (`Ma_co_so`);

--
-- Các ràng buộc cho bảng `benh_an`
--
ALTER TABLE `benh_an`
  ADD CONSTRAINT `benh_an_ibfk_1` FOREIGN KEY (`Ma_KCB`) REFERENCES `ho_so_benh_nhan` (`Ma_KCB`),
  ADD CONSTRAINT `benh_an_ibfk_2` FOREIGN KEY (`Ma_luot_kham`) REFERENCES `thong_tin_kham` (`Ma_luot_kham`),
  ADD CONSTRAINT `benh_an_ibfk_3` FOREIGN KEY (`Ma_chuyen_khoa`) REFERENCES `chuyen_khoa` (`Ma_chuyen_khoa`);

--
-- Các ràng buộc cho bảng `chi_dinh_dich_vu`
--
ALTER TABLE `chi_dinh_dich_vu`
  ADD CONSTRAINT `chi_dinh_dich_vu_ibfk_1` FOREIGN KEY (`Ma_luot_kham`) REFERENCES `thong_tin_kham` (`Ma_luot_kham`),
  ADD CONSTRAINT `chi_dinh_dich_vu_ibfk_2` FOREIGN KEY (`Ma_dv`) REFERENCES `dich_vu` (`Ma_dv`),
  ADD CONSTRAINT `chi_dinh_dich_vu_ibfk_3` FOREIGN KEY (`Ma_thu_thuat`) REFERENCES `thu_thuat_xet_nghiem` (`Ma_thu_thuat`),
  ADD CONSTRAINT `chi_dinh_dich_vu_ibfk_4` FOREIGN KEY (`Ma_xet_nghiem`) REFERENCES `ket_qua_xet_nghiem` (`Ma_xet_nghiem`);

--
-- Các ràng buộc cho bảng `ho_so_benh_nhan`
--
ALTER TABLE `ho_so_benh_nhan`
  ADD CONSTRAINT `ho_so_benh_nhan_ibfk_1` FOREIGN KEY (`Ma_xa`) REFERENCES `xa` (`Ma_xa`),
  ADD CONSTRAINT `ho_so_benh_nhan_ibfk_2` FOREIGN KEY (`Ma_dan_toc`) REFERENCES `dan_toc` (`Ma_dan_toc`),
  ADD CONSTRAINT `ho_so_benh_nhan_ibfk_3` FOREIGN KEY (`Ma_quoc_tich`) REFERENCES `quoc_tich` (`Ma_quoc_tich`),
  ADD CONSTRAINT `ho_so_benh_nhan_ibfk_4` FOREIGN KEY (`Ma_doi_tuong`) REFERENCES `doi_tuong_kcb` (`Ma_doi_tuong`),
  ADD CONSTRAINT `ho_so_benh_nhan_ibfk_5` FOREIGN KEY (`Ma_BHYT`) REFERENCES `bao_hiem_y_te` (`Ma_BHYT`),
  ADD CONSTRAINT `ho_so_benh_nhan_ibfk_6` FOREIGN KEY (`Ma_giam_ho`) REFERENCES `giam_ho` (`Ma_giam_ho`);

--
-- Các ràng buộc cho bảng `huyen`
--
ALTER TABLE `huyen`
  ADD CONSTRAINT `huyen_ibfk_1` FOREIGN KEY (`Ma_tinh`) REFERENCES `tinh` (`Ma_tinh`);

--
-- Các ràng buộc cho bảng `kcb_ban_dau`
--
ALTER TABLE `kcb_ban_dau`
  ADD CONSTRAINT `kcb_ban_dau_ibfk_1` FOREIGN KEY (`Ma_KCB`) REFERENCES `ho_so_benh_nhan` (`Ma_KCB`);

--
-- Các ràng buộc cho bảng `ke_don`
--
ALTER TABLE `ke_don`
  ADD CONSTRAINT `ke_don_ibfk_1` FOREIGN KEY (`Ma_don`) REFERENCES `don_thuoc` (`Ma_don`),
  ADD CONSTRAINT `ke_don_ibfk_2` FOREIGN KEY (`Ma_bac_si`) REFERENCES `bac_si` (`Ma_bac_si`);

--
-- Các ràng buộc cho bảng `lam_viec`
--
ALTER TABLE `lam_viec`
  ADD CONSTRAINT `lam_viec_ibfk_1` FOREIGN KEY (`Ma_bac_si`) REFERENCES `bac_si` (`Ma_bac_si`),
  ADD CONSTRAINT `lam_viec_ibfk_2` FOREIGN KEY (`Ma_co_so`) REFERENCES `co_so_kham_benh` (`Ma_co_so`);

--
-- Các ràng buộc cho bảng `tai_lieu_xet_nghiem`
--
ALTER TABLE `tai_lieu_xet_nghiem`
  ADD CONSTRAINT `tai_lieu_xet_nghiem_ibfk_1` FOREIGN KEY (`Ma_xet_nghiem`) REFERENCES `ket_qua_xet_nghiem` (`Ma_xet_nghiem`);

--
-- Các ràng buộc cho bảng `thong_tin_kham`
--
ALTER TABLE `thong_tin_kham`
  ADD CONSTRAINT `thong_tin_kham_ibfk_1` FOREIGN KEY (`Ma_KCB`) REFERENCES `ho_so_benh_nhan` (`Ma_KCB`),
  ADD CONSTRAINT `thong_tin_kham_ibfk_2` FOREIGN KEY (`Ma_bac_si`) REFERENCES `bac_si` (`Ma_bac_si`),
  ADD CONSTRAINT `thong_tin_kham_ibfk_3` FOREIGN KEY (`Ma_loai_kham`) REFERENCES `loai_hinh_kham` (`Ma_loai_kham`),
  ADD CONSTRAINT `thong_tin_kham_ibfk_4` FOREIGN KEY (`Ma_chuyen_khoa`) REFERENCES `chuyen_khoa` (`Ma_chuyen_khoa`),
  ADD CONSTRAINT `thong_tin_kham_ibfk_5` FOREIGN KEY (`Ma_don_thuoc`) REFERENCES `don_thuoc` (`Ma_don`);

--
-- Các ràng buộc cho bảng `thuoc_dieu_tri`
--
ALTER TABLE `thuoc_dieu_tri`
  ADD CONSTRAINT `thuoc_dieu_tri_ibfk_1` FOREIGN KEY (`Ma_thuoc`) REFERENCES `thuoc` (`Ma_thuoc`),
  ADD CONSTRAINT `thuoc_dieu_tri_ibfk_2` FOREIGN KEY (`Ma_don`) REFERENCES `don_thuoc` (`Ma_don`);

--
-- Các ràng buộc cho bảng `xa`
--
ALTER TABLE `xa`
  ADD CONSTRAINT `xa_ibfk_1` FOREIGN KEY (`Ma_huyen`) REFERENCES `huyen` (`Ma_huyen`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
