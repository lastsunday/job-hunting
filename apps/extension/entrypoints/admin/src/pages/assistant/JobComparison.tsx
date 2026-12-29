import { Button, Modal, Table } from 'antd';
import type { JobData } from '../../data/JobData';
import { formatSalary } from '../../components/salary';

export const comparisonLimit = 4;

const fields = {
  公司: (job: JobData) => job.company.name,
  月薪: (job: JobData) => formatSalary(job).monthly,
  预估年薪: (job: JobData) => formatSalary(job).annual,
  工作地点: (job: JobData) => job.address || job.location,
  学历: (job: JobData) => job.degree,
  技能: (job: JobData) => job.skillTagList?.join('、'),
  福利: (job: JobData) => job.welfareTagList?.join('、'),
};

type Props = {
  jobs: JobData[];
  open: boolean;
  onClose: () => void;
  onRemove: (id: string) => void;
};

export default function JobComparison({
  jobs,
  open,
  onClose,
  onRemove,
}: Props) {
  return (
    <Modal
      title="职位对比"
      open={open}
      onCancel={onClose}
      footer={null}
      width={1100}
    >
      <Table
        bordered
        size="small"
        pagination={false}
        scroll={{ x: 100 + jobs.length * 220 }}
        rowKey="label"
        dataSource={Object.entries(fields).map(([label, read]) => ({
          label,
          read,
        }))}
      >
        <Table.Column
          title="对比项"
          dataIndex="label"
          fixed="left"
          width={100}
        />
        {jobs.map((job) => (
          <Table.Column
            key={job.id}
            title={
              <>
                <a href={job.url} target="_blank" rel="noreferrer">
                  {job.name}
                </a>
                <Button
                  type="link"
                  size="small"
                  onClick={() => {
                    onRemove(job.id);
                    if (jobs.length === 1) onClose();
                  }}
                >
                  移除
                </Button>
              </>
            }
            render={(_, row) => row.read(job) || '未注明'}
          />
        ))}
      </Table>
    </Modal>
  );
}
