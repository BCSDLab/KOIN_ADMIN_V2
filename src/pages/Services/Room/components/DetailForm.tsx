import CustomForm from 'components/common/CustomForm';
import { Divider, FormInstance } from 'antd';
import * as S from 'styles/Detail.style';

export default function DetailForm({ form }: { form: FormInstance }) {
  const { required, max } = CustomForm.validateUtils();
  const requiredText = { ...required(), whitespace: true };

  return (
    <>
      <CustomForm.Input label="방이름" name="name" rules={[requiredText, max(225)]} />
      <CustomForm.GridRow gridColumns="1fr 1fr">
        <CustomForm.Input label="방종류" name="room_type" rules={[max(20)]} />
        <CustomForm.InputNumber label="방크기" name="size" />
      </CustomForm.GridRow>

      <CustomForm.Input label="주소" name="address" rules={[requiredText, max(65535)]} />
      <CustomForm.GridRow gridColumns="1fr 1fr">
        <CustomForm.InputNumber
          label="위도"
          name="latitude"
          rules={[
            required(),
            {
              type: 'number',
              min: 33,
              max: 39,
              message: '위도는 33~39 사이로 입력해주세요.',
            },
          ]}
        />
        <CustomForm.InputNumber
          label="경도"
          name="longitude"
          rules={[
            required(),
            {
              type: 'number',
              min: 124,
              max: 132,
              message: '경도는 124~132 사이로 입력해주세요.',
            },
          ]}
        />
      </CustomForm.GridRow>
      <CustomForm.Input label="전화번호" name="phone" />

      <Divider orientation="left">임대 유형</Divider>
      <S.CheckboxWrap>
        <CustomForm.Checkbox name="is_monthly_available">월세 가능</CustomForm.Checkbox>
        <CustomForm.Checkbox name="is_charter_available">전세 가능</CustomForm.Checkbox>
      </S.CheckboxWrap>

      <Divider orientation="left">사진</Divider>
      <S.UploadWrap>
        <CustomForm.MultipleUpload domain="lands" name="image_urls" form={form} />
      </S.UploadWrap>
    </>
  );
}
