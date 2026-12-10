import { UploadOutlined } from '@ant-design/icons';
import CustomForm from 'components/common/CustomForm';
import type { RoomFormValues } from 'model/room.model';
import * as S from 'styles/List.style';
import useRoomMutation from 'pages/Services/Room/useRoomMutation';
import DetailForm from './DetailForm';

export default function AddRoomModal({ onCancel }: { onCancel: () => void }) {
  const [form] = CustomForm.useForm<RoomFormValues>();
  const { addRoomMutation } = useRoomMutation();

  const createRoom = (values: RoomFormValues) => {
    addRoomMutation.mutate(values, {
      onSuccess: () => {
        onCancel();
        form.resetFields();
      },
    });
  };

  return (
    <CustomForm
      onFinish={createRoom}
      form={form}
      initialValues={{ is_monthly_available: false, is_charter_available: false }}
    >
      <S.DetailFormWrap>
        <DetailForm form={form} />
        <S.SubmitButtonWrap>
          <CustomForm.Button icon={<UploadOutlined />} htmlType="submit">
            완료
          </CustomForm.Button>
        </S.SubmitButtonWrap>
      </S.DetailFormWrap>
    </CustomForm>
  );
}
