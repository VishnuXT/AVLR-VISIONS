import React, { useState } from "react";
import uiux from "../../../Assests/images/uiux.svg";
import "./code.css";
import "./style.css";
import character from "../../../Assests/images/vedio.png";
import Servicesimg from "../../../Assests/images/Servicesop.png";

const Ccode = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const accordionData = [
    {
      title: "Pass",
      content: `#include <stdio.h>
#include <string.h>
#include <stdlib.h>

void main() {
    char opcode[10], operand[10], label[10], code[10], mnemonic[10];
    int locctr, start, length;
    FILE *fp1, *fp2, *fp3, *fp4;

    fp1 = fopen("INPUT.txt", "r");
    fp2 = fopen("OPTAB.txt", "r");
    fp3 = fopen("SYMTAB.txt", "w");
    fp4 = fopen("OUT.txt", "w");

    fscanf(fp1, "%s\\t%s\\t%s", label, opcode, operand);

    if (strcmp(opcode, "START") == 0) {
        start = atoi(operand);
        locctr = start;
        fprintf(fp4, "\\t%s\\t%s\\t%s\\n", label, opcode, operand);
        fscanf(fp1, "%s\\t%s\\t%s", label, opcode, operand);
    } else
        locctr = 0;

    while (strcmp(opcode, "END") != 0) {
        fprintf(fp4, "%d\\t", locctr);

        if (strcmp(label, "**") != 0)
            fprintf(fp3, "%s\\t%d\\n", label, locctr);

        fscanf(fp2, "%s\\t%s", code, mnemonic);

        while (strcmp(code, "END") != 0) {
            if (strcmp(opcode, code) == 0) {
                locctr += 3;
                break;
            }
            fscanf(fp2, "%s\\t%s", code, mnemonic);
        }

        if (strcmp(opcode, "WORD") == 0)
            locctr += 3;
        else if (strcmp(opcode, "RESW") == 0)
            locctr += (3 * atoi(operand));
        else if (strcmp(opcode, "RESB") == 0)
            locctr += atoi(operand);
        else if (strcmp(opcode, "BYTE") == 0)
            ++locctr;

        fprintf(fp4, "%s\\t%s\\t%s\\n", label, opcode, operand);
        fscanf(fp1, "%s\\t%s\\t%s", label, opcode, operand);
    }

    fprintf(fp4, "%s\\t%s\\t%s\\n", label, opcode, operand);

    length = locctr - start;
    printf("Length of the code: %d\\n", length);

    fclose(fp1);
    fclose(fp2);
    fclose(fp3);
    fclose(fp4);
}`,
    },
    {
      title: "absolute",
      content: `#include <stdio.h>
#include <string.h>
#include <stdlib.h>

void main() {
    FILE *fp;
    int i, j, addr1, staddr1;
    char name[10], line[50], name1[10], addr[10], ch, staddr[10];

    printf("Enter the program name: ");
    scanf("%s", name);

    fp = fopen("ABSSRC.txt", "r");
    fscanf(fp, "%s", line);

    for (i = 2, j = 0; j < 6; i++, j++)
        name1[j] = line[i];
    name1[j] = '\\0';

    printf("Name from obj: %s\\n", name1);

    if (strcmp(name, name1) == 0) {
        do {
            fscanf(fp, "%s", line);
            if (line[0] == 'T') {
                for (i = 2, j = 0; j < 6; i++, j++)
                    staddr[j] = line[i];
                staddr[j] = '\\0';
                staddr1 = atoi(staddr);
                i = 12;
                while (line[i] != '$') {
                    if (line[i] != '^') {
                        printf("%06d\\t%c%c\\n", staddr1, line[i], line[i + 1]);
                        staddr1++;
                        i += 2;
                    } else
                        i++;
                }
            } else if (line[0] == 'E') {
                fclose(fp);
                break;
            }
        } while (!feof(fp));
    }
}`,
    },
    {
      title: "bankers",
      content: `#include <stdio.h>

void main() {
    int alloc[10][10], max[10][10], avail[10], need[10][10], SafeSeq[10];
    int f[10], i, j, p, r, k, y, flag, ind = 0;

    printf("Enter the number of processes: ");
    scanf("%d", &p);
    printf("Enter the number of resources: ");
    scanf("%d", &r);

    printf("Enter the allocation matrix:\\n");
    for (i = 0; i < p; i++)
        for (j = 0; j < r; j++)
            scanf("%d", &alloc[i][j]);

    printf("Enter the max matrix:\\n");
    for (i = 0; i < p; i++)
        for (j = 0; j < r; j++)
            scanf("%d", &max[i][j]);

    printf("Enter the available matrix:\\n");
    for (i = 0; i < r; i++)
        scanf("%d", &avail[i]);

    for (i = 0; i < p; i++) {
        f[i] = 0;
        for (j = 0; j < r; j++)
            need[i][j] = max[i][j] - alloc[i][j];
    }

    for (i = 0; i < p; i++) {
        for (j = 0; j < p; j++) {
            if (f[j] == 0) {
                flag = 0;
                for (k = 0; k < r; k++) {
                    if (need[j][k] > avail[k]) {
                        flag = 1;
                        break;
                    }
                }
                if (flag == 0) {
                    SafeSeq[ind++] = j;
                    for (y = 0; y < r; y++)
                        avail[y] += alloc[j][y];
                    f[j] = 1;
                }
            }
        }
    }

    printf("\\nThe available resources: ");
    for (i = 0; i < r; i++)
        printf("%d\\t", avail[i]);

    printf("\\nSafe Sequence:\\n");
    for (i = 0; i < p - 1; i++)
        printf("P[%d] -> ", SafeSeq[i]);
    printf("P[%d]\\n", SafeSeq[p - 1]);
}`,
    },
    {
      title: "fcfs",
      content: `#include <stdio.h>
#define max 20

void main() {
    int s[max], i, h, n, f[max], j = 0, t = 0;
    printf("Enter the total number of requests: ");
    scanf("%d", &n);

    printf("Enter the requests:\\n");
    for (i = 0; i < n; i++)
        scanf("%d", &s[i]);

    printf("Enter head request: ");
    scanf("%d", &h);

    printf("\\nFCFS Disk Scheduling >>\\n");
    f[0] = h;

    for (i = 0; i < n; i++)
        f[i + 1] = s[i];

    for (i = 0; i <= n; i++)
        printf("%d\\t", f[i]);

    for (i = 0; i < n; i++) {
        if (f[i + 1] > f[i])
            j = f[i + 1] - f[i];
        else
            j = f[i] - f[i + 1];
        t += j;
    }

    printf("\\nTotal seek time: %d\\n", t);
}`,
    },
  ];

  return (
    <div>
      <div className="accordion-container">
        {accordionData.map((item, index) => (
          <div key={index} className="accordion-item">
            <div
              className={`accordion-header ${
                activeIndex === index ? "active" : ""
              }`}
              onClick={() => toggleAccordion(index)}
            >
              {item.title}
              <span className="accordion-icon">
                {activeIndex === index ? "−" : "+"}
              </span>
            </div>
            <div
              className={`accordion-content ${
                activeIndex === index ? "show" : ""
              }`}
            >
              <pre>
                <code>{item.content}</code>
              </pre>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Ccode;
