import { Button, Modal, Table } from 'antd';
import type { JobData } from '../../data/JobData';
import { formatSalary } from '../../components/salary';
import { useJob } from '../../hooks/job';
import dayjs from 'dayjs';
import { PLATFORM_LIEPIN } from '@/common';

export const comparisonLimit = 4;
const { platformFormat } = useJob();

export const comparisonFields = {
  公司: (job: JobData) => job.company.name,
  招聘平台: (job: JobData) => job.platform && platformFormat(job.platform),
  职位日期: (job: JobData) => job.publishDatetime && dayjs(job.publishDatetime).isValid()
    ? `${job.platform === PLATFORM_LIEPIN ? '最近刷新' : '发布'}：${dayjs(job.publishDatetime).format('YYYY-MM-DD')}`
    : null,
  月薪: (job: JobData) => formatSalary(job).monthly,
  预估年薪: (job: JobData) => formatSalary(job).annual,
  工作地点: (job: JobData) => job.address || job.location,
  学历: (job: JobData) => job.degree,
  经验要求: (job: JobData) => String(job.demandYear) === '0'
    ? '不限经验'
    : job.demandYear > 0 ? `${job.demandYear} 年以上` : null,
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
        dataSource={Object.entries(comparisonFields).map(([label, read]) => ({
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
