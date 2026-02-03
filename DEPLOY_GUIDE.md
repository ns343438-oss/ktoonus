# 배포 가이드 (Deployment Guide)

본 문서는 인프라 엔지니어에게 전달을 위한 배포 가이드입니다.

## 1. 배포 파일 (Source Code)

첨부된 `ktoon-deploy.zip` 파일이 빌드된 소스코드입니다.

- **파일 구성**:
  - `index.html`: 진입점 파일
  - `assets/`: CSS, JS, 이미지 등 정적 리소스

## 2. S3 업로드

`ktoon-deploy.zip`의 압축을 해제한 후, **모든 파일을 S3 버킷의 루트 경로(root)**에 업로드해 주세요.
(S3 버킷이 정적 웹 호스팅용으로 설정되어 있거나 CloudFront 오리진으로 연결되어 있어야 합니다.)

## 3. CloudFront 설정 (Geo Restriction)

**요청사항**: 내부 IP 제한 대신, **미국(US) 지역에서만 접근 가능하도록** 설정 부탁드립니다.

1. AWS Console 접속 -> CloudFront -> 해당 Distribution 선택
2. **Security** 탭 -> **Geographic restrictions** 섹션에서 **Edit** 클릭
3. **Restriction type**을 **Allow list**로 선택
4. **Countries**에서 **United States** 선택 후 저장

이렇게 설정하면 미국 외의 지역에서는 접근이 차단됩니다. 확인 후 추후 해제하거나 변경 요청 드리겠습니다.
