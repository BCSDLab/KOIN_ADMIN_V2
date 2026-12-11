import CustomForm from 'components/common/CustomForm';
import { Divider, FormInstance } from 'antd';
import * as S from 'styles/Detail.style';

export default function DetailForm({ form }: { form: FormInstance }) {
  const { required, max, pattern } = CustomForm.validateUtils();

  return (
    <>
      <CustomForm.Input
        label="방이름"
        name="name"
        rules={[required(), max(225)]}
      />
      <CustomForm.GridRow gridColumns="1fr 1fr">
        <CustomForm.Input label="방종류" name="room_type" rules={[max(20)]} />
        <CustomForm.InputNumber label="방크기" name="size" />
      </CustomForm.GridRow>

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
              message: '33~39 사이로 입력해주세요',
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
              message: '124~132 사이로 입력해주세요',
            },
          ]}
        />
      </CustomForm.GridRow>
      <CustomForm.Input
        label="전화번호"
        name="phone"
        rules={[{
          ...pattern(/^[0-9]{3}-[0-9]{3,4}-[0-9]{4}$/, '전화번호 형식을 맞춰주세요'),
          transform: (phone?: string | null) => phone?.trim(),
        }]}
      />
      <CustomForm.Input
        label="주소"
        name="address"
        rules={[{ ...required(), whitespace: true }, max(65535)]}
      />

      <Divider orientation="left">임대 유형</Divider>
      <S.CheckboxWrap>
        <CustomForm.Checkbox name="is_monthly_available">
          월세 가능
        </CustomForm.Checkbox>
        <CustomForm.Checkbox name="is_charter_available">
          전세 가능
        </CustomForm.Checkbox>
      </S.CheckboxWrap>

      <Divider orientation="left">사진</Divider>
      <S.UploadWrap>
        <CustomForm.MultipleUpload
          domain="lands"
          name="image_urls"
          form={form}
        />
      </S.UploadWrap>
    </>
  );
}
