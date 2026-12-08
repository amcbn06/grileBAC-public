#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("back.in");
int n, x[10], nr, prima[10];

int valid(int k)                        // regina k (pe linia k) nu e atacata de regine 1..k-1
{
    for (int i = 1; i < k; i++)
        if (x[i] == x[k] || x[k] - x[i] == k - i || x[i] - x[k] == k - i)
            return 0;                   // aceeasi coloana sau aceeasi diagonala
    return 1;
}

void back(int k)
{
    for (int c = 1; c <= n; c++)
    {
        x[k] = c;
        if (valid(k))
        {
            if (k == n)
            {
                if (nr == 0)
                    for (int i = 1; i <= n; i++) prima[i] = x[i];
                nr++;
            }
            else back(k + 1);
        }
    }
}

int main()
{
    fin >> n;                           // 1 <= n <= 8
    back(1);
    cout << "solutii: " << nr << "\n";
    cout << "prima:";
    if (nr == 0) cout << " -";
    else
        for (int i = 1; i <= n; i++) cout << " " << prima[i];
    cout << "\n";
    return 0;
}
